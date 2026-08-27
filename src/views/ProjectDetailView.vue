<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ExternalLink, FolderGit2 } from '@lucide/vue'
import { useProjectsStore } from '@/stores/projects'

const props = defineProps<{
  slug: string
}>()

const store = useProjectsStore()
const project = computed(() => store.getBySlug(props.slug))
</script>

<template>
  <section class="max-w-3xl mx-auto px-4 py-16">
    <RouterLink to="/projects" class="btn btn-ghost btn-sm mb-6">
      <ArrowLeft class="size-4" />
      Back to projects
    </RouterLink>

    <template v-if="project">
      <h1 class="text-3xl font-bold mb-2">{{ project.title }}</h1>
      <p class="text-base-content/60 mb-4">{{ project.year }}</p>
      <p class="text-lg mb-6">{{ project.description }}</p>

      <div class="flex flex-wrap gap-2 mb-8">
        <span v-for="tech in project.tech" :key="tech" class="badge badge-outline badge-primary">
          {{ tech }}
        </span>
      </div>

      <div class="flex gap-3">
        <a v-if="project.repoUrl" :href="project.repoUrl" target="_blank" rel="noopener" class="btn btn-outline">
          <FolderGit2 class="size-4" />
          Repository
        </a>
        <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" class="btn btn-primary">
          <ExternalLink class="size-4" />
          Live site
        </a>
      </div>
    </template>

    <div v-else class="alert alert-warning">
      <span>Project not found.</span>
    </div>
  </section>
</template>
