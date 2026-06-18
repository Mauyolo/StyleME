import { defineStore } from 'pinia'

const STORAGE_KEY = 'styleme-preferences'

const defaultPreferences = {
  style: '',
  budget: '',
  size: '',
  favoriteColor: '',
  frequency: '',
  couponGenerated: '',
}

export const useUserStore = defineStore('user', {
  state: () => ({
    ...defaultPreferences,
  }),

  getters: {
    hasPreferences: (state) =>
      Boolean(state.style && state.budget && state.size && state.favoriteColor && state.frequency),
  },

  actions: {
    savePreferences(preferences) {
      this.style = preferences.style
      this.budget = Number(preferences.budget)
      this.size = preferences.size
      this.favoriteColor = preferences.favoriteColor
      this.frequency = preferences.frequency
      this.couponGenerated = 'STYLEME10'

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          style: this.style,
          budget: this.budget,
          size: this.size,
          favoriteColor: this.favoriteColor,
          frequency: this.frequency,
          couponGenerated: this.couponGenerated,
        }),
      )
    },

    loadPreferences() {
      const storedPreferences = localStorage.getItem(STORAGE_KEY)

      if (!storedPreferences) return

      try {
        const preferences = JSON.parse(storedPreferences)

        this.style = preferences.style || ''
        this.budget = preferences.budget || ''
        this.size = preferences.size || ''
        this.favoriteColor = preferences.favoriteColor || ''
        this.frequency = preferences.frequency || ''
        this.couponGenerated = preferences.couponGenerated || ''
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    },
  },
})
