<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Project } from '@/types/portfolio'

defineProps<{
  project: Project
}>()
</script>

<template>
  <div class="card bg-base-200 shadow-sm hover:shadow-md transition-shadow">
    <div class="card-body">
      <h3 class="card-title">{{ project.title }}</h3>
      <p class="text-base-content/70">{{ project.summary }}</p>
      <div class="flex flex-wrap gap-2 mt-2">
        <span v-for="tech in project.tech" :key="tech" class="badge badge-outline badge-primary">
          {{ tech }}
        </span>
      </div>
      <div class="card-actions justify-end mt-4">
        <RouterLink :to="{ name: 'project-detail', params: { slug: project.slug } }" class="btn btn-primary btn-sm">
          View details
        </RouterLink>
      </div>
    </div>
  </div>
</template>
