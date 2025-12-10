import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  persist: true,

  state: () => ({
    user: null
  }),

  getters: {
    isAuthenticated: (state) => state.user !== null,
    getCurrentUser: (state) => state.user
  },

  actions: {
    setUser(userData) {
      this.user = userData
    },

    login(userData) {
      // Simulate login - in real app, this would call an API
      this.user = {
        id: userData.id || 1,
        name: userData.name || 'Guest User',
        email: userData.email || 'user@example.com',
        avatar: userData.avatar || null
      }
    },

    register(userData) {
      // Simulate registration - in real app, this would call an API
      this.user = {
        id: Math.random().toString(36).substr(2, 9),
        name: userData.name,
        email: userData.email,
        avatar: null
      }
    },

    logout() {
      this.user = null
    },

    updateProfile(updates) {
      if (this.user) {
        this.user = { ...this.user, ...updates }
      }
    }
  }
})

