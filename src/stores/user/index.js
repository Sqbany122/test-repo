import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const isAuthenticated = computed(() => user.value !== null)

  function setUser(userData) {
    user.value = userData
  }

  function login(userData) {
    // Simulate login - in real app, this would call an API
    user.value = {
      id: userData.id || 1,
      name: userData.name || 'Guest User',
      email: userData.email || 'user@example.com',
      avatar: userData.avatar || null
    }
  }

  function register(userData) {
    // Simulate registration - in real app, this would call an API
    user.value = {
      id: Math.random().toString(36).substr(2, 9),
      name: userData.name,
      email: userData.email,
      avatar: null
    }
  }

  function logout() {
    user.value = null
  }

  function updateProfile(updates) {
    if (user.value) {
      user.value = { ...user.value, ...updates }
    }
  }

  return {
    user,
    isAuthenticated,
    setUser,
    login,
    register,
    logout,
    updateProfile
  }
})

