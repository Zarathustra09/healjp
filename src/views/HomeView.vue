<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <section class="hero min-h-[80vh]">
    <div class="hero-content text-center">
      <div class="max-w-2xl">
        <h1 class="text-5xl font-bold">Hi, I'm Joshua Pardo</h1>
        <p class="py-6 text-lg text-base-content/70">
          A software developer building thoughtful, well-crafted web applications.
          This is my portfolio — take a look at what I've been working on.
        </p>
        <RouterLink to="/projects" class="btn btn-primary">
          View my work
          <ArrowRight class="size-4" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
