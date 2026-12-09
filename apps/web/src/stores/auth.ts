import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { LoginPayload, RegisterPayload, UserProfile } from '@/api/auth'
import { fetchCurrentUser, loginRequest, registerRequest } from '@/api/auth'
import { TOKEN_STORAGE_KEY } from '@/api/http'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_STORAGE_KEY) ?? '')
  const user = ref<UserProfile | null>(null)

  const isAuthenticated = computed(() => Boolean(token.value))

  function setToken(value: string) {
    token.value = value
    localStorage.setItem(TOKEN_STORAGE_KEY, value)
  }

  function clear() {
    token.value = ''
    user.value = null
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  }

  async function loginWithPassword(payload: LoginPayload) {
    const result = await loginRequest(payload)
    setToken(result.token)
    user.value = result.user
  }

  async function registerAccount(payload: RegisterPayload) {
    const result = await registerRequest(payload)
    setToken(result.token)
    user.value = result.user
  }

  // 刷新页面后 store 是空的，靠 token 回填用户信息。
  async function loadCurrentUser() {
    if (!token.value) {
      return null
    }

    user.value = await fetchCurrentUser()

    return user.value
  }

  return {
    token,
    user,
    isAuthenticated,
    setToken,
    clear,
    loginWithPassword,
    registerAccount,
    loadCurrentUser,
  }
})
