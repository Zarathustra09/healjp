<script setup lang="ts">
import { useCursor } from '@/composables/useCursor'

const { cursorX, cursorY, isEnabled } = useCursor()
</script>

<template>
  <div
    v-if="isEnabled"
    class="glass pointer-events-none fixed left-0 top-0 z-40 flex size-14 items-center justify-center rounded-full text-[0.65rem] font-medium tracking-wide text-base-content/90 opacity-70"
    :style="{ transform: `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)` }"
  >
    Scroll
  </div>
</template>
