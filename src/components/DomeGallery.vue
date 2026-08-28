<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useProjectsStore } from '@/stores/projects'
import type { Screenshot } from '@/types/portfolio'

const DRIFT_SPEED = 0.028
const FRICTION = 0.94
const DRAG_SENSITIVITY = 0.22
const RX_LIMIT = 22
const AZ_SPREAD = 100
const EL_SPREAD_FALLBACK = 55
// The dome only covers AZ_SPREAD worth of azimuth (a bulge, not a full
// wraparound sphere) — rotation must stay bounded or a big drag/momentum
// spin can rotate all the tiles out of the clipped viewport, leaving an
// empty void with nothing to grab onto to bring them back.
const RY_LIMIT = AZ_SPREAD * 0.42
const DRAG_THRESHOLD = 4

function gridCols(isMobile: boolean) {
  return isMobile ? 4 : 7
}

function gridRows(isMobile: boolean) {
  return isMobile ? 5 : 5
}

const store = useProjectsStore()

const viewportEl = ref<HTMLElement | null>(null)
const isDragging = ref(false)
const isPaused = ref(false)
const isMobileGrid = ref(false)
const rx = ref(-4)
const ry = ref(0)
const domeRadius = ref(520)
const tileSize = ref(92)
// Derived per-measurement so the dome's vertical coverage matches whatever
// aspect ratio the viewport actually has at the chosen (width-driven)
// radius — a fixed spread here would over- or under-cover the height
// depending on the box's shape, pushing whole rows outside the clipped
// viewport (see computeGeometry).
const elSpread = ref(EL_SPREAD_FALLBACK)
const hoveredShot = ref<Screenshot | null>(null)
const activeTileShot = ref<Screenshot | null>(null)

let reducedMotion = false
let rafId: number | undefined
let velRy = 0
let driftDir = 1
let lastX = 0
let lastY = 0
let dragStarted = false
let activePointerId: number | null = null
let mediaQuery: MediaQueryList | undefined
let resizeObserver: ResizeObserver | undefined

const hasScreenshots = computed(() => store.activeProject.screenshots.length > 0)

interface DomeTile {
  key: string
  az: number
  el: number
  shot: Screenshot
  isPrimary: boolean
}

// Proper spherical (great-circle) distance from dead-center, not a
// grid-index approximation — azimuth and elevation rotation combine
// non-linearly, so a tile that looks equally "close" by row/column count
// can still be far more foreshortened/displaced on screen depending on how
// the two axes interact.
function sphericalDistance(az: number, el: number) {
  const azRad = (az * Math.PI) / 180
  const elRad = (el * Math.PI) / 180
  return Math.acos(Math.min(1, Math.max(-1, Math.cos(elRad) * Math.cos(azRad))))
}

const tiles = computed<DomeTile[]>(() => {
  const shots = store.activeProject.screenshots
  if (!shots.length) return []

  const cols = gridCols(isMobileGrid.value)
  const rows = gridRows(isMobileGrid.value)
  const azStep = AZ_SPREAD / (cols - 1)
  const elStep = elSpread.value / (rows - 1)

  interface Cell {
    key: string
    az: number
    el: number
    distance: number
  }

  const cells: Cell[] = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const az = -AZ_SPREAD / 2 + c * azStep
      const el = -elSpread.value / 2 + r * elStep
      cells.push({ key: `${r}-${c}`, az, el, distance: sphericalDistance(az, el) })
    }
  }

  // Guarantee every unique screenshot gets a clickable "primary" tile by
  // directly claiming the N cells that are provably closest to dead-center
  // for the N unique screenshots, rather than deriving primaries from
  // wherever the natural repeating pattern happens to place them. Picking
  // "whichever occurrence is closest" can still leave a shot with no safely
  // central occurrence at all once the grid is small enough that most cells
  // sit near an edge — this sidesteps that entirely: the reserved cells are
  // *by construction* the best available in this grid, whatever its size.
  const sortedByDistance = [...cells].sort((a, b) => a.distance - b.distance)
  const primaryShotByCellKey = new Map<string, number>()
  sortedByDistance.slice(0, shots.length).forEach((cell, index) => {
    primaryShotByCellKey.set(cell.key, index)
  })

  let fillIndex = 0
  return cells.map((cell) => {
    const primaryShotIndex = primaryShotByCellKey.get(cell.key)
    if (primaryShotIndex !== undefined) {
      return { key: cell.key, az: cell.az, el: cell.el, shot: shots[primaryShotIndex]!, isPrimary: true }
    }
    const shotIndex = fillIndex % shots.length
    fillIndex++
    return { key: cell.key, az: cell.az, el: cell.el, shot: shots[shotIndex]!, isPrimary: false }
  })
})

function computeGeometry(width: number, height: number) {
  if (width <= 0 || height <= 0) return

  // Radius is driven by WIDTH alone, so the dome always bleeds slightly
  // past the viewport's left/right edges (the "full bleed" look) whatever
  // size the box is.
  const azHalfRad = (AZ_SPREAD / 2) * (Math.PI / 180)
  const radius = (width * 1.02) / (2 * Math.sin(azHalfRad))
  domeRadius.value = radius

  // Elevation spread is then SOLVED FOR at that same radius so the dome's
  // vertical coverage matches this box's actual height, instead of being
  // fixed and hoping the aspect ratio lines up. Picking elSpread
  // independently (both a fixed AZ_SPREAD and a fixed EL_SPREAD) let a wide,
  // short viewport push whichever dimension wasn't the binding constraint
  // way past "slight overflow" into serious clipping — far enough that a
  // primary (clickable) tile's true center could land outside the visible,
  // clipped dome entirely.
  //
  // Capped well short of 1: on a narrow, TALL viewport (a portrait phone),
  // this width-driven radius is small while the height it needs to cover is
  // comparatively large, which can demand an elHalfSin at or past 1 — an
  // elSpread approaching (or exceeding) a full hemisphere. Tiles out past
  // roughly ±50° elevation are already near the limit of what looks and
  // hit-tests reliably as a flat rotated plane, so beyond that the dome
  // simply stops growing taller (leaving a little empty margin above/below
  // in that box) rather than stretching into unstable territory.
  const elHalfSin = Math.min(0.74, (height * 1.0) / (2 * radius))
  const elHalfRad = Math.asin(elHalfSin)
  elSpread.value = elHalfRad * 2 * (180 / Math.PI)

  const cols = gridCols(isMobileGrid.value)
  const rows = gridRows(isMobileGrid.value)
  const azStepRad = (AZ_SPREAD / (cols - 1)) * (Math.PI / 180)
  const elStepRad = (elSpread.value / (rows - 1)) * (Math.PI / 180)

  // Chord length between adjacent tile centers (always <= arc length), so
  // flat square tiles never overlap even at the least-foreshortened, near-center
  // positions where their screen projection is closest to true physical size.
  const azChord = 2 * radius * Math.sin(azStepRad / 2)
  const elChord = 2 * radius * Math.sin(elStepRad / 2)
  tileSize.value = Math.max(44, Math.min(azChord, elChord) * 0.72)
}

function handleGridBreakpointChange() {
  isMobileGrid.value = window.innerWidth < 768
  if (viewportEl.value) {
    computeGeometry(viewportEl.value.clientWidth, viewportEl.value.clientHeight)
  }
}

function handleResize(entries: ResizeObserverEntry[]) {
  const entry = entries[entries.length - 1]
  if (!entry) return
  computeGeometry(entry.contentRect.width, entry.contentRect.height)
}

function clampRx(value: number) {
  return Math.min(RX_LIMIT, Math.max(-RX_LIMIT, value))
}

function clampRy(value: number) {
  return Math.min(RY_LIMIT, Math.max(-RY_LIMIT, value))
}

function frameStep() {
  if (!isDragging.value) {
    if (Math.abs(velRy) > 0.01) {
      velRy *= FRICTION
      const next = ry.value + velRy
      if (next > RY_LIMIT || next < -RY_LIMIT) velRy = 0
      ry.value = clampRy(next)
    } else if (!isPaused.value && !reducedMotion) {
      const next = ry.value + DRIFT_SPEED * driftDir
      if (next >= RY_LIMIT || next <= -RY_LIMIT) driftDir *= -1
      ry.value = clampRy(next)
    }
  }
  rafId = requestAnimationFrame(frameStep)
}

function onPointerDown(event: PointerEvent) {
  // Don't capture the pointer or mark a drag yet — a plain tap on a tile
  // must still deliver a normal click to that tile's <button>. Capturing
  // immediately redirects the eventual pointerup (and the click it
  // synthesizes) to the viewport instead of the tapped element, silently
  // breaking every tile click. Only escalate to a drag once the pointer
  // has actually moved past a small threshold.
  activePointerId = event.pointerId
  dragStarted = false
  velRy = 0
  lastX = event.clientX
  lastY = event.clientY
}

function onPointerMove(event: PointerEvent) {
  if (activePointerId === null || event.pointerId !== activePointerId) return

  const dx = event.clientX - lastX
  const dy = event.clientY - lastY

  if (!dragStarted) {
    if (Math.abs(dx) < DRAG_THRESHOLD && Math.abs(dy) < DRAG_THRESHOLD) return
    dragStarted = true
    isDragging.value = true
    viewportEl.value?.setPointerCapture(event.pointerId)
  }

  lastX = event.clientX
  lastY = event.clientY
  ry.value = clampRy(ry.value + dx * DRAG_SENSITIVITY)
  rx.value = clampRx(rx.value - dy * DRAG_SENSITIVITY)
  velRy = dx * DRAG_SENSITIVITY
}

function onPointerUp(event: PointerEvent) {
  if (activePointerId !== null && event.pointerId === activePointerId && dragStarted) {
    viewportEl.value?.releasePointerCapture(event.pointerId)
  }
  activePointerId = null
  dragStarted = false
  isDragging.value = false
  if (reducedMotion) velRy = 0
}

function onTileEnter(shot: Screenshot) {
  hoveredShot.value = shot
}

function onTileLeave() {
  hoveredShot.value = null
}

function openTile(shot: Screenshot) {
  activeTileShot.value = shot
}

function closeTile() {
  activeTileShot.value = null
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && activeTileShot.value) {
    closeTile()
  }
}

watch(
  () => store.activeProject.slug,
  () => {
    hoveredShot.value = null
    activeTileShot.value = null
  },
)

// The dome viewport is v-if'd out entirely for projects with no screenshots,
// so its element (and anything observing it) is destroyed and recreated
// whenever a project toggles that state — re-attach the observer each time
// it reappears rather than assuming the original mount is still around.
watch(hasScreenshots, async (has) => {
  if (!has) return
  await nextTick()
  if (viewportEl.value) resizeObserver?.observe(viewportEl.value)
})

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  isMobileGrid.value = window.innerWidth < 768

  mediaQuery = window.matchMedia('(max-width: 767px)')
  mediaQuery.addEventListener('change', handleGridBreakpointChange)

  resizeObserver = new ResizeObserver(handleResize)
  if (viewportEl.value) resizeObserver.observe(viewportEl.value)

  window.addEventListener('keydown', onKeydown)

  if (!reducedMotion) rafId = requestAnimationFrame(frameStep)
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  mediaQuery?.removeEventListener('change', handleGridBreakpointChange)
  resizeObserver?.disconnect()
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="w-full">
    <template v-if="hasScreenshots">
      <div
        ref="viewportEl"
        class="dome-viewport"
        :class="{ 'is-dragging': isDragging }"
        role="group"
        :aria-label="`${store.activeProject.title} screenshot gallery — drag to rotate`"
        :style="{ '--dome-r': `${domeRadius}px` }"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @mouseenter="isPaused = true"
        @mouseleave="isPaused = false; onTileLeave()"
      >
        <div
          class="dome-sphere"
          :style="{ '--rx': `${rx}deg`, '--ry': `${ry}deg` }"
        >
          <div
            v-for="tile in tiles"
            :key="tile.key"
            class="dome-tile"
            :style="{
              '--az': `${tile.az}deg`,
              '--el': `${tile.el}deg`,
              '--dome-r': `${domeRadius}px`,
              '--dome-tile-w': `${tileSize}px`,
              '--dome-tile-h': `${tileSize}px`,
            }"
          >
            <button
              v-if="tile.isPrimary"
              type="button"
              class="block size-full appearance-none border-0 bg-transparent p-0"
              :aria-label="`View ${tile.shot.title}`"
              @mouseenter="onTileEnter(tile.shot)"
              @focusin="onTileEnter(tile.shot)"
              @focusout="onTileLeave()"
              @click="openTile(tile.shot)"
            >
              <img :src="tile.shot.src" :alt="tile.shot.title" loading="lazy" decoding="async" draggable="false" />
            </button>
            <img
              v-else
              :src="tile.shot.src"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        </div>

        <div class="dome-vignette"></div>
      </div>

      <div class="mt-3 flex min-h-5 items-center gap-2 text-xs text-base-content/55">
        <template v-if="hoveredShot">
          <span class="badge badge-sm badge-primary">{{ hoveredShot.badge }}</span>
          <span class="text-base-content/80">{{ hoveredShot.title }}</span>
        </template>
        <span v-else>Drag to rotate — click a screenshot to view it larger</span>
      </div>
    </template>

    <div v-else class="glass flex min-h-[20rem] flex-col items-center justify-center gap-4 rounded-2xl px-8 py-16 text-center">
      <h3 class="font-display text-3xl font-normal text-base-content sm:text-4xl">
        {{ store.activeProject.title }}
      </h3>
      <p class="text-sm text-base-content/60">{{ store.activeProject.type }}</p>
      <div class="flex flex-wrap justify-center gap-2">
        <span
          v-for="tech in store.activeProject.tech"
          :key="tech"
          class="badge badge-outline badge-sm badge-primary"
        >
          {{ tech }}
        </span>
      </div>
      <a
        v-if="store.activeProject.liveUrl"
        :href="store.activeProject.liveUrl"
        target="_blank"
        rel="noopener"
        class="glass mt-2 rounded-full px-5 py-2 text-xs font-semibold text-base-content transition-colors hover:text-primary"
      >
        Visit live site
      </a>
    </div>

    <Transition name="fade">
      <div
        v-if="activeTileShot"
        class="fixed inset-0 z-50 flex items-center justify-center bg-base-100/85 p-6 backdrop-blur-sm"
        @click="closeTile"
      >
        <div class="glass max-w-3xl overflow-hidden rounded-2xl" @click.stop>
          <img :src="activeTileShot.src" :alt="activeTileShot.title" class="block max-h-[70vh] w-full object-contain" />
          <div class="flex items-center justify-between gap-4 border-t border-base-content/10 px-5 py-4">
            <div class="flex items-center gap-2">
              <span class="badge badge-sm badge-primary">{{ activeTileShot.badge }}</span>
              <span class="text-sm font-medium text-base-content">{{ activeTileShot.title }}</span>
            </div>
            <button
              type="button"
              class="glass rounded-full px-4 py-1.5 text-xs font-semibold text-base-content"
              @click="closeTile"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
