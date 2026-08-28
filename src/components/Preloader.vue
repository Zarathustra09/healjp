<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useDeckStore } from '@/stores/deck'

const deck = useDeckStore()
const percentage = ref(0)
const segmentCount = 32
const dangerThreshold = 0.85

let intervalId: number | undefined

const segments = computed(() =>
  Array.from({ length: segmentCount }, (_, index) => {
    const ratio = (index + 1) / segmentCount
    return {
      isDanger: ratio > dangerThreshold,
      isActive: ratio * 100 <= percentage.value,
    }
  }),
)

const needlePosition = computed(() => `${Math.min(percentage.value, 100)}%`)

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const step = reduced ? 20 : 2
  const tick = reduced ? 10 : 24

  intervalId = window.setInterval(() => {
    percentage.value = Math.min(100, percentage.value + step)
    if (percentage.value >= 100) {
      if (intervalId) window.clearInterval(intervalId)
      window.setTimeout(() => deck.finishLoading(), reduced ? 20 : 300)
    }
  }, tick)
})

onBeforeUnmount(() => {
  if (intervalId) window.clearInterval(intervalId)
})
</script>

<template>
  <Transition name="fade">
    <div
      v-if="deck.isLoading"
      class="fixed inset-0 z-50 flex items-center justify-center bg-base-100"
      role="status"
      aria-live="polite"
      aria-label="Website is loading"
    >
      <div class="glass w-[min(90vw,26rem)] rounded-2xl p-8">
        <div class="mb-6 flex items-center justify-between text-sm text-base-content/80">
          <span>Loading portfolio</span>
          <strong class="tabular-nums text-base-content">{{ percentage }}%</strong>
        </div>

        <div class="flex h-16 items-end gap-1" aria-hidden="true">
          <span
            v-for="(segment, index) in segments"
            :key="index"
            class="flex-1 rounded-sm bg-base-content/15 transition-colors duration-150"
            :class="[
              segment.isActive && !segment.isDanger ? 'bg-base-content/90' : '',
              segment.isActive && segment.isDanger ? 'bg-brand-red' : '',
            ]"
            :style="{ height: `${20 + ((index % 5) * 15)}%` }"
          ></span>
        </div>

        <div class="relative mt-3 h-px w-full bg-base-content/20">
          <span
            class="absolute -top-1 h-2 w-px bg-base-content transition-[left] duration-150 ease-linear"
            :style="{ left: needlePosition }"
          ></span>
        </div>
      </div>
    </div>
  </Transition>
</template>
