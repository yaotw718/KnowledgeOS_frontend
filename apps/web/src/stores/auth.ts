import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('knowledgeos_token') ?? '')
  const isAuthenticated = computed(() => Boolean(token.value))

  function setToken(value: string) {
    token.value = value
    localStorage.setItem('knowledgeos_token', value)
  }

  function clearToken() {
    token.value = ''
    localStorage.removeItem('knowledgeos_token')
  }

  return {
    token,
    isAuthenticated,
    setToken,
    clearToken,
  }
})
