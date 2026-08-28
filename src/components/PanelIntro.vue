<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useDeckStore } from '@/stores/deck'

const deck = useDeckStore()

let intervalId: number | undefined

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  intervalId = window.setInterval(() => deck.cycleHeroWord(), reduced ? 2400 : 1800)
})

onBeforeUnmount(() => {
  if (intervalId) window.clearInterval(intervalId)
})
</script>

<template>
  <section
    id="panel-intro"
    :aria-hidden="deck.activePanel.id !== 'intro'"
    class="absolute inset-0 flex min-h-dvh items-end justify-center px-6 pb-36 pt-28 text-center transition-opacity duration-700 sm:px-10 md:pb-28"
    :class="
      deck.activePanel.id === 'intro'
        ? 'pointer-events-auto opacity-100'
        : 'pointer-events-none opacity-0'
    "
  >
    <div class="w-[min(94vw,74rem)]">
      <h1
        class="mb-5 flex flex-col items-center gap-2 text-sm tracking-wide text-base-content/70"
      >
        <span class="text-xs font-medium uppercase tracking-[0.2em] text-base-content/60">
          Joshua Pardo
        </span>
        <strong class="text-lg font-semibold uppercase tracking-[0.13em] text-base-content sm:text-xl">
          Full-Stack Development
        </strong>
      </h1>

      <h2
        class="relative m-0 grid text-balance text-[clamp(4rem,13vw,12.8rem)] leading-[0.84] font-normal text-base-content"
        aria-label="Code. Craft. Clarity."
      >
        <span
          v-for="word in deck.heroWords"
          :key="word"
          class="hero-word"
          :class="{ 'is-current': word === deck.activeHeroWord }"
          aria-hidden="true"
        >
          {{ word }}
        </span>
      </h2>
    </div>
  </section>
</template>
