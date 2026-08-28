<script setup lang="ts">
import type { Panel } from '@/types/portfolio'
import { useDeckStore } from '@/stores/deck'
import ProjectPicker from '@/components/ProjectPicker.vue'
import DomeGallery from '@/components/DomeGallery.vue'

const props = defineProps<{
  panel: Panel
}>()

const deck = useDeckStore()

const isActive = () => deck.activePanel.id === props.panel.id
const isWork = () => props.panel.id === 'work'
</script>

<template>
  <section
    :id="`panel-${panel.id}`"
    :aria-hidden="!isActive()"
    class="absolute inset-0 flex min-h-dvh items-end px-6 pb-36 pt-28 transition-opacity duration-700 sm:px-10 md:items-center md:pb-20 lg:px-16"
    :class="[
      isActive() ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
      isWork() ? 'md:pr-0' : '',
    ]"
  >
    <div
      class="js-panel-scroll scroll-thin relative max-h-[min(72dvh,48rem)] w-full overflow-y-auto py-6 pr-2 md:max-h-[calc(100dvh-12rem)]"
      :class="isWork() ? 'md:overflow-visible md:pr-0' : 'md:w-[min(35vw,42rem)]'"
    >
      <div :class="isWork() ? 'md:flex md:items-start md:gap-16' : ''">
        <div
          :class="
            isWork()
              ? 'js-panel-scroll scroll-thin md:w-[min(30vw,32rem)] md:max-h-[calc(100dvh-12rem)] md:shrink-0 md:overflow-y-auto md:pr-2'
              : ''
          "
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

          <ProjectPicker v-if="isWork()" class="mt-8" />
        </div>

        <div v-if="isWork()" class="mt-10 md:mt-0 md:min-w-0 md:flex-1 md:border-l md:border-base-content/15 md:pl-16">
          <DomeGallery />
        </div>
      </div>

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
