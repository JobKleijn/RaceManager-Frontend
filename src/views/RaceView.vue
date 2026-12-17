<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'

const userId = ref<number | null>(null)
const errorMessage = ref<string>('')
const isLoading = ref<boolean>(true)

const authStore = useAuthStore()
const router = useRouter()

async function fetchMyUserId(): Promise<void> {
  isLoading.value = true
  errorMessage.value = ''
  try {
    // Automatically includes: Authorization: Bearer <token>
    const { data } = await api.get<number>('/api/races/my-races')
    userId.value = data
  } catch {
    errorMessage.value = 'Failed to fetch user ID. Check console or login status.'
  } finally {
    isLoading.value = false
  }
}

function handleLogout(): void {
  authStore.logout()
  router.push({ name: 'Login' })
}

onMounted(() => {
  fetchMyUserId()
})
</script>

<template>
  <section class="bg-gray-50 dark:bg-gray-900 min-h-screen flex items-center justify-center px-6 py-8">
    <div class="w-full max-w-md bg-white rounded-lg shadow dark:border dark:bg-gray-800 dark:border-gray-700 p-6 sm:p-8 space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-xl font-bold text-gray-900 dark:text-white">
          JWT Auth Test
        </h1>
        <button
            @click="handleLogout"
            class="text-sm text-red-600 hover:underline dark:text-red-400 font-medium"
        >
          Logout
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="text-sm text-gray-500 dark:text-gray-400">
        Verifying JWT with backend...
      </div>

      <!-- Success Card -->
      <div
          v-else-if="userId !== null"
          class="p-4 text-sm text-green-800 border border-green-300 rounded-lg bg-green-50 dark:bg-gray-800 dark:text-green-400 dark:border-green-800"
      >
        <p class="font-semibold">Authenticated successfully!</p>
        <p class="mt-1">
          Logged-in User ID from backend: <span class="font-mono font-bold text-base">{{ userId }}</span>
        </p>
      </div>

      <!-- Error Alert -->
      <div
          v-else-if="errorMessage"
          class="p-4 text-sm text-red-800 border border-red-300 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 dark:border-red-800"
      >
        {{ errorMessage }}
      </div>

      <button
          @click="fetchMyUserId"
          class="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
      >
        Re-test Endpoint
      </button>
    </div>
  </section>
</template>
