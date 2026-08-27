<script setup lang="ts">
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<template>
  <AppNavbar />
  <main class="min-h-screen bg-base-100">
    <RouterView />
  </main>
  <AppFooter />
</template>
