<script setup lang="ts">
import { FolderGit2, Link, Mail } from '@lucide/vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer footer-center bg-base-200 text-base-content p-8">
    <nav class="flex gap-4">
      <a
        href="https://github.com/Zarathustra09"
        target="_blank"
        rel="noopener"
        aria-label="GitHub"
        class="btn btn-ghost btn-circle"
      >
        <FolderGit2 class="size-5" />
      </a>
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener"
        aria-label="LinkedIn"
        class="btn btn-ghost btn-circle"
      >
        <Link class="size-5" />
      </a>
      <a
        href="mailto:joshua.pardo30@gmail.com"
        aria-label="Email"
        class="btn btn-ghost btn-circle"
      >
        <Mail class="size-5" />
      </a>
    </nav>
    <aside>
      <p>© {{ year }} Joshua Pardo. Built with Vue, Tailwind CSS, and daisyUI.</p>
    </aside>
  </footer>
</template>
