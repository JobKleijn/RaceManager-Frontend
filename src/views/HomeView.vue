<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="container mx-auto p-4 min-h-screen">
    <nav class="mb-6 pb-4 border-b">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">{{ route.meta.title || 'Home' }}</h1>
      <p class="text-gray-600 dark:text-gray-400 mt-2">Dynamic title from router</p>
    </nav>

    <div class="space-y-6">
      <section>
        <h2 class="text-xl font-semibold mb-3 dark:text-white">Welcome!</h2>
        <p class="text-gray-700 dark:text-gray-300">
          This is your Vue Router home page. Navigate between pages seamlessly!
        </p>
      </section>

      <div class="grid md:grid-cols-2 gap-4">
        <a href="/" class="card h-full p-6 border rounded-lg hover:shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <h3 class="text-xl font-bold mb-2 dark:text-white">Home</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Main landing page</p>
        </a>

        <a href="/register" class="card h-full p-6 border rounded-lg hover:shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <h3 class="text-xl font-bold mb-2 dark:text-white">Register</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">User registration page</p>
        </a>

        <a href="/hello/World" class="card h-full p-6 border rounded-lg hover:shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <h3 class="text-xl font-bold mb-2 dark:text-white">Hello World</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Dynamic route example</p>
        </a>

        <a href="/dynamic/123" class="card h-full p-6 border rounded-lg hover:shadow-lg dark:bg-gray-800 dark:border-gray-700">
          <h3 class="text-xl font-bold mb-2 dark:text-white">Dynamic ID</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Test dynamic route parameters</p>
        </a>
      </div>

      <section v-if="route.params.id" class="mt-8 p-4 bg-blue-50 rounded-lg dark:bg-blue-900/20">
        <h3 class="text-lg font-semibold mb-2 dark:text-white">Route Parameters</h3>
        <p class="font-mono text-sm">ID: {{ route.params.id }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.card:hover {
  transform: translateY(-2px);
  transition: all 0.3s ease;
}
</style>