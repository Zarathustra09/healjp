import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useCursor() {
  const cursorX = ref(-120)
  const cursorY = ref(-120)
  const isActive = ref(false)
  const isEnabled = ref(false)

  let raf = 0
  let pendingX = -120
  let pendingY = -120

  function apply() {
    cursorX.value = pendingX
    cursorY.value = pendingY
    raf = 0
  }

  function handleMouseMove(event: MouseEvent) {
    pendingX = event.clientX
    pendingY = event.clientY
    if (!raf) raf = requestAnimationFrame(apply)
  }

  function handleMouseEnter(event: MouseEvent) {
    const target = event.target
    if (!(target instanceof Element)) return
    if (target.closest('[data-cursor-hover]')) {
      isActive.value = true
    }
  }

  function handleMouseOut(event: MouseEvent) {
    const related = event.relatedTarget
    if (related instanceof Element && related.closest('[data-cursor-hover]')) return
    isActive.value = false
  }

  onMounted(() => {
    isEnabled.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isEnabled.value) return

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseEnter, { passive: true })
    window.addEventListener('mouseout', handleMouseOut, { passive: true })
  })

  onBeforeUnmount(() => {
    if (raf) cancelAnimationFrame(raf)
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('mouseover', handleMouseEnter)
    window.removeEventListener('mouseout', handleMouseOut)
  })

  return { cursorX, cursorY, isActive, isEnabled }
}
