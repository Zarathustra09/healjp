<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { useDeckStore } from '@/stores/deck'

const deck = useDeckStore()
</script>

<template>
  <div class="fixed bottom-5 right-5 z-30 flex items-center gap-3 sm:bottom-6 sm:right-6">
    <button
      type="button"
      class="glass btn btn-circle btn-ghost text-base-content/72 disabled:opacity-25"
      :disabled="!deck.canPrev"
      aria-label="Previous section"
      @click="deck.prev()"
    >
      <ChevronLeft class="size-5" />
    </button>

    <div class="relative h-px w-14 overflow-hidden bg-base-content/20 sm:w-24">
      <span
        class="absolute inset-y-0 left-0 bg-base-content transition-[width] duration-500 ease-out"
        :style="{ width: `${deck.progress * 100}%` }"
      ></span>
    </div>

    <button
      type="button"
      class="glass btn btn-circle btn-ghost text-base-content/72 disabled:opacity-25"
      :disabled="!deck.canNext"
      aria-label="Next section"
      @click="deck.next()"
    >
      <ChevronRight class="size-5" />
    </button>
  </div>
</template>
