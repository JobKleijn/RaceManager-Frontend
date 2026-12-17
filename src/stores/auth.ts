import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'
import type { AuthResponse, AuthRequest } from '../types/auth'

export const useAuthStore = defineStore('auth', () => {
    const accessToken = ref<string | null>(null)
    const isAuthenticated = computed<boolean>(() => !!accessToken.value)

    async function login(credentials: AuthRequest): Promise<void> {
        const { data } = await api.post<AuthResponse>('/api/auth/login', credentials)
        accessToken.value = data.accessToken
    }

    function logout(): void {
        accessToken.value = null
    }

    return { accessToken, isAuthenticated, login, logout }
})
