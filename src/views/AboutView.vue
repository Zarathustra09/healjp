<script setup lang="ts">
const skills = ['Vue', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PHP', 'PostgreSQL']

const timeline = [
  { year: '2026', label: 'Building this portfolio and shipping new projects' },
  { year: '2024', label: 'Started focusing on full-stack web development' },
]
</script>

<template>
  <section class="max-w-3xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold mb-6">About Me</h1>
    <p class="text-lg text-base-content/70 mb-10">
      I'm a software developer who enjoys building clean, functional web applications
      end-to-end — from backend APIs to polished frontend interfaces.
    </p>

    <h2 class="text-xl font-semibold mb-4">Skills</h2>
    <div class="flex flex-wrap gap-2 mb-10">
      <span v-for="skill in skills" :key="skill" class="badge badge-lg badge-secondary">
        {{ skill }}
      </span>
    </div>

    <h2 class="text-xl font-semibold mb-4">Timeline</h2>
    <ul class="timeline timeline-vertical">
      <li v-for="(item, index) in timeline" :key="item.year">
        <div class="timeline-start">{{ item.year }}</div>
        <div class="timeline-middle">
          <div class="size-3 rounded-full bg-primary"></div>
        </div>
        <div class="timeline-end timeline-box">{{ item.label }}</div>
        <hr v-if="index < timeline.length - 1" />
      </li>
    </ul>
  </section>
</template>
