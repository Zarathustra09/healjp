<script setup lang="ts">
import type { Panel } from '@/types/portfolio'
import { useDeckStore } from '@/stores/deck'
import { useProjectsStore } from '@/stores/projects'

const props = defineProps<{
  panel: Panel
}>()

const deck = useDeckStore()
const projectsStore = useProjectsStore()

const isActive = () => deck.activePanel.id === props.panel.id
</script>

<template>
  <section
    :id="`panel-${panel.id}`"
    :aria-hidden="!isActive()"
    class="absolute inset-0 flex min-h-dvh items-end px-6 pb-36 pt-28 transition-opacity duration-700 sm:px-10 md:items-center md:pb-20 lg:px-16"
    :class="isActive() ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'"
  >
    <div
      class="js-panel-scroll scroll-thin relative max-h-[min(72dvh,48rem)] w-full overflow-y-auto py-6 pr-2 md:max-h-[calc(100dvh-12rem)] md:w-[min(35vw,42rem)]"
    >
      <p
        class="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-base-content/64"
      >
        <span class="tabular-nums text-base-content">{{ panel.kicker }}</span>
        {{ panel.kickerLabel }}
      </p>

      <h2 class="mb-6 max-w-[17ch] text-balance text-[clamp(2.25rem,4.25vw,4.7rem)] leading-[1.15] font-normal text-base-content">
        {{ panel.title }}
      </h2>

      <p
        v-for="(paragraph, index) in panel.paragraphs"
        :key="index"
        class="mb-4 max-w-[62ch] text-[clamp(0.94rem,1.05vw,1.15rem)] leading-relaxed text-base-content/78 last:mb-0"
      >
        {{ paragraph }}
      </p>

      <ul v-if="panel.id === 'work'" class="mt-6 flex flex-col gap-4">
        <li
          v-for="project in projectsStore.projects"
          :key="project.slug"
          class="border-t border-base-content/15 pt-4 first:border-t-0 first:pt-0"
        >
          <p class="text-base font-semibold text-base-content">{{ project.title }}</p>
          <p class="mb-2 text-sm text-base-content/70">{{ project.summary }}</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in project.tech"
              :key="tech"
              class="badge badge-outline badge-sm badge-primary"
            >
              {{ tech }}
            </span>
          </div>
        </li>
      </ul>

      <a
        v-if="panel.id === 'contact'"
        href="mailto:joshua.pardo30@gmail.com"
        class="btn btn-primary mt-6 rounded-full"
      >
        joshua.pardo30@gmail.com
      </a>
    </div>
  </section>
</template>
