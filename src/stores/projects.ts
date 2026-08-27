import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Project } from '@/types/portfolio'

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref<Project[]>([
    {
      slug: 'portfolio-site',
      title: 'Personal Portfolio',
      summary: 'This site — a Vue 3 SPA styled with Tailwind and daisyUI.',
      description:
        'A multi-route portfolio built with Vue 3, TypeScript, Vite, Tailwind CSS v4, and daisyUI. Showcases projects, background, and contact info.',
      tech: ['Vue', 'TypeScript', 'Tailwind CSS', 'daisyUI', 'Pinia'],
      repoUrl: 'https://github.com/Zarathustra09/healjp',
      year: 2026,
    },
  ])

  const activeTag = ref<string | null>(null)

  const allTags = computed(() => {
    const tags = new Set<string>()
    for (const project of projects.value) {
      for (const tech of project.tech) tags.add(tech)
    }
    return Array.from(tags)
  })

  const filteredProjects = computed(() => {
    if (!activeTag.value) return projects.value
    return projects.value.filter((project) => project.tech.includes(activeTag.value!))
  })

  function setTagFilter(tag: string | null) {
    activeTag.value = tag
  }

  function getBySlug(slug: string) {
    return projects.value.find((project) => project.slug === slug)
  }

  return { projects, activeTag, allTags, filteredProjects, setTagFilter, getBySlug }
})
