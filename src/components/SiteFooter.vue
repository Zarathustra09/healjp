<script setup lang="ts">
import { FolderGit2, Link } from '@lucide/vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer
    class="fixed bottom-5 left-5 z-30 flex max-w-[calc(100vw-8.5rem)] items-center gap-3 text-xs text-base-content/60 sm:bottom-6 sm:left-6 sm:max-w-none"
  >
    <a
      href="https://github.com/Zarathustra09"
      target="_blank"
      rel="noopener"
      aria-label="GitHub"
      class="shrink-0 transition-colors hover:text-base-content"
    >
      <FolderGit2 class="size-4" />
    </a>
    <a
      href="https://linkedin.com"
      target="_blank"
      rel="noopener"
      aria-label="LinkedIn"
      class="shrink-0 transition-colors hover:text-base-content"
    >
      <Link class="size-4" />
    </a>
    <span class="truncate">© {{ year }} Joshua Pardo</span>
  </footer>
</template>
