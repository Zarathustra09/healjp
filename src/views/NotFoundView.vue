<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero min-h-[70vh]">
    <div class="hero-content text-center">
      <div>
        <h1 class="text-5xl font-bold">404</h1>
        <p class="py-6 text-base-content/70">This page doesn't exist.</p>
        <RouterLink to="/" class="btn btn-primary">Back home</RouterLink>
      </div>
    </div>
  </section>
</template>
