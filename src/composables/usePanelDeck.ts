import { onBeforeUnmount, onMounted } from 'vue'
import { useDeckStore } from '@/stores/deck'

const WHEEL_LOCK_MS = 760
const WHEEL_LOCK_MS_REDUCED = 80
const SWIPE_THRESHOLD = 48

export function usePanelDeck() {
  const deck = useDeckStore()

  let wheelLocked = false
  let touchStartX = 0
  let touchStartY = 0
  let touchActive = false

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  function isInsideScrollableContent(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false
    const scrollable = target.closest('.js-panel-scroll')
    if (!scrollable) return false
    const atTop = scrollable.scrollTop <= 0
    const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1
    return !(atTop || atBottom)
  }

  function isInsideDome(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false
    return Boolean(target.closest('.dome-viewport'))
  }

  function lockWheel() {
    wheelLocked = true
    const delay = prefersReducedMotion() ? WHEEL_LOCK_MS_REDUCED : WHEEL_LOCK_MS
    window.setTimeout(() => {
      wheelLocked = false
    }, delay)
  }

  function handleWheel(event: WheelEvent) {
    if (deck.isLoading) return
    if (wheelLocked) return
    if (isInsideScrollableContent(event.target)) return
    if (Math.abs(event.deltaY) < 4) return

    event.preventDefault()
    if (event.deltaY > 0) {
      deck.next()
    } else {
      deck.prev()
    }
    lockWheel()
  }

  function handleTouchStart(event: TouchEvent) {
    if (isInsideScrollableContent(event.target)) return
    if (isInsideDome(event.target)) return
    const touch = event.touches[0]
    if (!touch) return
    touchActive = true
    touchStartX = touch.clientX
    touchStartY = touch.clientY
  }

  function handleTouchMove(event: TouchEvent) {
    if (!touchActive) return
    if (isInsideScrollableContent(event.target)) return
  }

  function resetTouchState() {
    touchActive = false
  }

  function handleTouchEnd(event: TouchEvent) {
    if (!touchActive) return
    touchActive = false
    const touch = event.changedTouches[0]
    if (!touch) return
    const deltaX = touch.clientX - touchStartX
    const deltaY = touch.clientY - touchStartY

    if (Math.abs(deltaY) < Math.abs(deltaX)) return
    if (Math.abs(deltaY) < SWIPE_THRESHOLD) return

    if (deltaY < 0) {
      deck.next()
    } else {
      deck.prev()
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (deck.isMenuOpen && event.key === 'Escape') {
      deck.closeMenu()
      return
    }
    if (deck.isLoading) return

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
      case 'PageDown':
        event.preventDefault()
        deck.next()
        break
      case 'ArrowUp':
      case 'ArrowLeft':
      case 'PageUp':
        event.preventDefault()
        deck.prev()
        break
      case 'Home':
        event.preventDefault()
        deck.goTo(0)
        break
      case 'End':
        event.preventDefault()
        deck.goTo(deck.panels.length - 1)
        break
    }
  }

  onMounted(() => {
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('touchcancel', resetTouchState, { passive: true })
    window.addEventListener('keydown', handleKeydown)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('wheel', handleWheel)
    window.removeEventListener('touchstart', handleTouchStart)
    window.removeEventListener('touchmove', handleTouchMove)
    window.removeEventListener('touchend', handleTouchEnd)
    window.removeEventListener('touchcancel', resetTouchState)
    window.removeEventListener('keydown', handleKeydown)
  })
}
