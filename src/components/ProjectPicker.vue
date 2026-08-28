<script setup lang="ts">
import { useProjectsStore } from '@/stores/projects'

const store = useProjectsStore()
</script>

<template>
  <ul class="flex flex-col">
    <li v-for="project in store.projects" :key="project.slug">
      <button
        type="button"
        class="group flex w-full items-center gap-3 border-l-2 py-2.5 pl-4 text-left transition-colors"
        :class="
          project.slug === store.activeProject.slug
            ? 'border-base-content text-base-content'
            : 'border-base-content/15 text-base-content/55 hover:border-base-content/40 hover:text-base-content/85'
        "
        @click="store.setActiveProject(project.slug)"
      >
        <span class="truncate text-sm font-medium">{{ project.title }}</span>
        <span class="shrink-0 text-xs text-base-content/40 group-hover:text-base-content/60">
          {{ project.type }}
        </span>
      </button>
    </li>
  </ul>
</template>
