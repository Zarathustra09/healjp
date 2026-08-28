<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="flex min-h-dvh items-center justify-center bg-base-100 px-6 text-center">
    <div>
      <h1 class="text-[clamp(4rem,13vw,9rem)] font-normal leading-none text-base-content">404</h1>
      <p class="mb-8 mt-4 text-base-content/70">This page doesn't exist.</p>
      <RouterLink to="/" class="glass inline-flex rounded-full px-6 py-3 text-sm font-semibold text-base-content">
        Back home
      </RouterLink>
    </div>
  </div>
</template>
