import { defineStore } from 'pinia'
import { products } from '../data/products'
import { useUserStore } from './userStore'

const PURCHASES_KEY = 'styleme-purchases'

export const useProductStore = defineStore('products', {
  state: () => ({
    products,
    purchases: [],
  }),

  actions: {
    loadProducts() {
      this.products = products
      this.loadPurchases()
    },

    loadPurchases() {
      const storedPurchases = localStorage.getItem(PURCHASES_KEY)

      if (!storedPurchases) return

      try {
        this.purchases = JSON.parse(storedPurchases)
      } catch {
        localStorage.removeItem(PURCHASES_KEY)
        this.purchases = []
      }
    },

    buyProduct({ product, selectedSize, quantity, customer }) {
      const purchase = {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        selectedSize,
        quantity,
        unitPrice: product.price,
        total: Number(product.price) * Number(quantity),
        customer,
        createdAt: new Date().toISOString(),
        status: 'Compra confirmada',
      }

      this.purchases.unshift(purchase)
      localStorage.setItem(PURCHASES_KEY, JSON.stringify(this.purchases))

      return purchase
    },

    getRecommendedProducts() {
      const userStore = useUserStore()

      return this.products.filter((product) => {
        const matchesStyle = product.style === userStore.style
        const matchesBudget = Number(product.price) <= Number(userStore.budget)
        const matchesSize = product.size.includes(userStore.size)
        const matchesColor = product.color === userStore.favoriteColor

        return matchesStyle && matchesBudget && matchesSize && matchesColor
      })
    },
  },
})
