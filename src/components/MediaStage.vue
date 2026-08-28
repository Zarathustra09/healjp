<script setup lang="ts">
import { computed } from 'vue'
import { useDeckStore } from '@/stores/deck'

const deck = useDeckStore()

const isIntro = computed(() => deck.activePanel.id === 'intro')
</script>

<template>
  <div class="fixed inset-0 -z-10" aria-hidden="true">
    <Transition name="fade" mode="out-in">
      <img
        :key="deck.activePanel.id"
        :src="deck.activePanel.media"
        :style="{ objectPosition: deck.activePanel.mobileObjectPosition }"
        alt=""
        class="absolute inset-0 size-full object-cover"
      />
    </Transition>
    <div class="stage-treatment"></div>
    <div class="panel-shade" :class="{ 'is-active': !isIntro }"></div>
    <div class="film-grain"></div>
  </div>
</template>
