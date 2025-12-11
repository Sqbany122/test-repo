import { defineStore } from 'pinia'

export const useProductsFiltersStore = defineStore('productsFilters', {
  state: () => ({
    filters: {
      location: [],
      type: [],
      duration: [],
      function: [],
      operator: [],
      coverage: [],
      dataAmount: []
    },
    phone: null
  }),

  getters: {
    hasActiveFilters: (state) => {
      return Object.values(state.filters).some(filterArray => filterArray.length > 0)
    },
    hasPhoneFilter: (state) => {
      return state.phone !== null
    }
  },

  actions: {
    removePhoneFilter() {
      this.phone = null
    },
    setPhoneFilter(phone) {
      this.phone = phone
    },
    setFilters(newFilters) {
      this.filters = { ...this.filters, ...newFilters }
    },

    resetFilters() {
      this.filters = {
        location: [],
        type: [],
        duration: [],
        function: [],
        operator: [],
        coverage: [],
        dataAmount: []
      }
      this.phone = null
    }
  }
})
