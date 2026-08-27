<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
}
</script>

<template>
  <section class="max-w-lg mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold mb-2">Contact</h1>
    <p class="text-base-content/70 mb-8">Have a question or want to work together? Send me a message.</p>

    <div v-if="submitted" class="alert alert-success mb-6">
      <span>Thanks for reaching out! I'll get back to you soon.</span>
    </div>

    <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
      <fieldset class="fieldset">
        <legend class="fieldset-legend">Name</legend>
        <input v-model="name" type="text" class="input w-full" placeholder="Your name" required />
      </fieldset>

      <fieldset class="fieldset">
        <legend class="fieldset-legend">Email</legend>
        <input v-model="email" type="email" class="input w-full" placeholder="you@example.com" required />
      </fieldset>

      <fieldset class="fieldset">
        <legend class="fieldset-legend">Message</legend>
        <textarea v-model="message" class="textarea w-full h-32" placeholder="Your message" required></textarea>
      </fieldset>

      <button type="submit" class="btn btn-primary mt-2">Send message</button>
    </form>
  </section>
</template>
