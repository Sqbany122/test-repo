import { defineStore } from 'pinia'

// Mock API fetch function
const fetchProductDetails = async (id) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const data = await fetch(`/test_api/product_${id}.json`)
  .then(res => res.json())
  return data
}

export const useCartStore = defineStore('cart', {
  persist: true,
  state: () => ({
    items: [],
    recentlyAddedItem: null,
    shippingCost: 0,
    promoCode: null
  }),

  getters: {
    cartShippingCost: (state) => state.shippingCost,
    cartCount: (state) => state.items.length,
    totalItemsCount: (state) => state.items.length,
    cartTotal: (state) => {
      return state.items.reduce((total, item) => {
        const itemTotal = Number(item.price) || 0
        return total + itemTotal
      }, 0)
    },
    cartAdditionalItemsTotal: (state) => {
      return state.items.reduce((total, item) => {
        const additionalTotal = (item.selectedAdditionalItems || []).reduce((acc, selectedId) => {
          const option = (item.availableAdditionalItems || []).find(opt => opt.id === selectedId)
          return acc + (option ? (Number(option.price) || 0) : 0)
        }, 0)
        return total + additionalTotal
      }, 0)
    },
    cartFinalTotal: (state) => {
      // Calculate base items total (without additional items)
      const baseItemsTotal = state.items.reduce((total, item) => {
        const itemPrice = Number(item.price) || 0
        return total + itemPrice
      }, 0)
      
      // Apply discount for multiple cards (10% off if 2+ items) to base items only
      const discountedBaseTotal = state.items.length >= 2 ? baseItemsTotal * 0.9 : baseItemsTotal
      
      // Calculate additional items total (no discount applied)
      const additionalItemsTotal = state.items.reduce((total, item) => {
        const additionalTotal = (item.selectedAdditionalItems || []).reduce((acc, selectedId) => {
          const option = (item.availableAdditionalItems || []).find(opt => opt.id === selectedId)
          return acc + (option ? (Number(option.price) || 0) : 0)
        }, 0)
        return total + additionalTotal
      }, 0)
      
      // Add shipping cost
      return discountedBaseTotal + additionalItemsTotal + state.shippingCost
    },
    // Helper to get selected additional items for a specific cart item
    getItemSelectedAdditionalItems: (state) => (cartItemId) => {
      const item = state.items.find((item) => item.cartItemId === cartItemId)
      return item?.selectedAdditionalItems || []
    },
    // Helper to get available additional items for a specific cart item
    getItemAvailableAdditionalItems: (state) => (cartItemId) => {
      const item = state.items.find((item) => item.cartItemId === cartItemId)
      return item?.availableAdditionalItems || []
    },
    getPromoCode: (state) => state.promoCode,
  },

  actions: {
    saveToLocalStorage() {
      this.items = this.items
    },

    async addItem(product, quantity = 1) {
      this.recentlyAddedItem = product
      
      // Fetch product details including available additional items
      const details = await fetchProductDetails(product.id)
      const availableAdditionalItems = details.product.additionalItems || []

      // Add each item as a separate entry with a unique cartItemId
      for (let i = 0; i < quantity; i++) {
        this.items.push({
          ...product,
          sameCardForDifferentDevice: product.sameCardForDifferentDevice || '',
          cartItemId: Date.now() + Math.random(), // unique ID for each cart entry
          selectedAdditionalItems: [], // Store selected additional items IDs
          availableAdditionalItems: availableAdditionalItems // Store available options from API
        })
      }
      this.saveToLocalStorage()
    },

    addAdditionalItems(cartItemId, selectedAdditionalItems) {
      const item = this.items.find((item) => item.cartItemId === cartItemId)
      if (item) {
        item.selectedAdditionalItems = selectedAdditionalItems
        this.saveToLocalStorage()
      }
    },

    removeItem(cartItemId) {
      const index = this.items.findIndex((item) => item.cartItemId === cartItemId)
      if (index > -1) {
        this.items.splice(index, 1)
        this.saveToLocalStorage()
      }
    },

    removeItemByIndex(index) {
      if (index >= 0 && index < this.items.length) {
        this.items.splice(index, 1)
        this.saveToLocalStorage()
      }
    },

    clearCart() {
      this.items = []
      this.shippingCost = 0
      this.recentlyAddedItem = null
      this.promoCode = null
      this.saveToLocalStorage()
    },

    setCartShippingCost(cost) {
      this.shippingCost = cost
      this.saveToLocalStorage()
    },

    setPromoCode(code) {
      this.promoCode = code
      this.saveToLocalStorage()
    },

    removePromoCode() {
      this.promoCode = null
      this.saveToLocalStorage()
    }
  },
})
