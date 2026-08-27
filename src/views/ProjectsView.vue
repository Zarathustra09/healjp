<script setup lang="ts">
import { useProjectsStore } from '@/stores/projects'
import ProjectCard from '@/components/ProjectCard.vue'

const store = useProjectsStore()
</script>

<template>
  <section class="max-w-5xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold mb-2">Projects</h1>
    <p class="text-base-content/70 mb-8">A selection of things I've built.</p>

    <div class="flex flex-wrap gap-2 mb-8">
      <button
        class="btn btn-sm"
        :class="store.activeTag === null ? 'btn-primary' : 'btn-outline'"
        @click="store.setTagFilter(null)"
      >
        All
      </button>
      <button
        v-for="tag in store.allTags"
        :key="tag"
        class="btn btn-sm"
        :class="store.activeTag === tag ? 'btn-primary' : 'btn-outline'"
        @click="store.setTagFilter(tag)"
      >
        {{ tag }}
      </button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProjectCard v-for="project in store.filteredProjects" :key="project.slug" :project="project" />
    </div>
  </section>
</template>
