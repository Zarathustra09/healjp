<script setup lang="ts">
import { computed } from 'vue'
import MediaStage from '@/components/MediaStage.vue'
import TopBar from '@/components/TopBar.vue'
import PanelIntro from '@/components/PanelIntro.vue'
import PanelContent from '@/components/PanelContent.vue'
import SectionControls from '@/components/SectionControls.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import ScrollCursor from '@/components/ScrollCursor.vue'
import Preloader from '@/components/Preloader.vue'
import { useDeckStore } from '@/stores/deck'
import { usePanelDeck } from '@/composables/usePanelDeck'

const deck = useDeckStore()
usePanelDeck()

const contentPanels = computed(() => deck.panels.filter((panel) => panel.id !== 'intro'))
</script>

<template>
  <a
    href="#main-content"
    class="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-base-content px-4 py-2 text-sm font-semibold text-base-100 transition-transform focus:translate-y-0"
  >
    Skip to content
  </a>

  <div class="relative h-dvh w-full overflow-hidden bg-base-100 text-base-content">
    <MediaStage />
    <TopBar />

    <main id="main-content" class="relative h-full w-full">
      <PanelIntro />
      <PanelContent v-for="panel in contentPanels" :key="panel.id" :panel="panel" />
    </main>

    <SectionControls />
    <SiteFooter />
    <ScrollCursor />
    <Preloader />

    <p class="sr-only" aria-live="polite">{{ deck.activePanel.navLabel }}</p>
  </div>
</template>
