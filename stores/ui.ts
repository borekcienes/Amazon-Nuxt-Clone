import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Product, ToastMessage } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const isMobileMenuOpen = ref(false)
  const isMiniCartOpen = ref(false)
  const isLocationModalOpen = ref(false)
  const isQuickViewOpen = ref(false)
  const isAddressModalOpen = ref(false)
  const isLoginModalOpen = ref(false)
  const isMobileFilterOpen = ref(false)
  const isAlexaOpen = ref(false)
  const recentlyViewedIds = ref<string[]>([])
  const quickViewProduct = ref<Product | null>(null)
  const darkMode = ref(false)

  const deliveryCity = ref('Kocaeli')
  const deliveryPostalCode = ref('41050')
  const deliveryLabel = ref('Alıcı: Mehmet')

  const toasts = ref<ToastMessage[]>([])
  let nextToastId = 1

  function initTheme(): void {
    if (!import.meta.client) return
    const saved = localStorage.getItem('amazon_tr_theme')
    if (saved === 'dark') {
      darkMode.value = true
      document.documentElement.classList.add('dark')
    }
    const savedCity = localStorage.getItem('amazon_tr_city')
    const savedPostal = localStorage.getItem('amazon_tr_postal')
    if (savedCity) deliveryCity.value = savedCity
    if (savedPostal) deliveryPostalCode.value = savedPostal
    try {
      const rawHist = localStorage.getItem('amazon_tr_history')
      if (rawHist) recentlyViewedIds.value = JSON.parse(rawHist) as string[]
    } catch {
      recentlyViewedIds.value = []
    }
  }

  function addRecentlyViewed(productId: string): void {
    if (!productId) return
    const filtered = recentlyViewedIds.value.filter((id) => id !== productId)
    recentlyViewedIds.value = [productId, ...filtered].slice(0, 18)
    if (import.meta.client) {
      localStorage.setItem('amazon_tr_history', JSON.stringify(recentlyViewedIds.value))
    }
  }

  function clearRecentlyViewed(): void {
    recentlyViewedIds.value = []
    if (import.meta.client) {
      localStorage.removeItem('amazon_tr_history')
    }
  }

  function toggleDarkMode(): void {
    darkMode.value = !darkMode.value
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', darkMode.value)
      localStorage.setItem('amazon_tr_theme', darkMode.value ? 'dark' : 'light')
    }
  }

  function setLocation(city: string, postalCode: string, label?: string): void {
    deliveryCity.value = city
    deliveryPostalCode.value = postalCode
    if (label) deliveryLabel.value = label
    if (import.meta.client) {
      localStorage.setItem('amazon_tr_city', city)
      localStorage.setItem('amazon_tr_postal', postalCode)
    }
    isLocationModalOpen.value = false
    showToast(`Teslimat konumu ${city} ${postalCode} olarak güncellendi.`, 'info')
  }

  function openQuickView(product: Product): void {
    quickViewProduct.value = product
    isQuickViewOpen.value = true
  }

  function closeQuickView(): void {
    isQuickViewOpen.value = false
    quickViewProduct.value = null
  }

  function showToast(text: string, type: ToastMessage['type'] = 'success'): void {
    const id = nextToastId++
    toasts.value.push({ id, text, type })
    if (import.meta.client) {
      window.setTimeout(() => {
        dismissToast(id)
      }, 3600)
    }
  }

  function dismissToast(id: number): void {
    toasts.value = toasts.value.filter((item) => item.id !== id)
  }

  return {
    isMobileMenuOpen,
    isMiniCartOpen,
    isLocationModalOpen,
    isQuickViewOpen,
    isAddressModalOpen,
    isLoginModalOpen,
    isMobileFilterOpen,
    isAlexaOpen,
    recentlyViewedIds,
    quickViewProduct,
    darkMode,
    deliveryCity,
    deliveryPostalCode,
    deliveryLabel,
    toasts,
    initTheme,
    toggleDarkMode,
    setLocation,
    openQuickView,
    closeQuickView,
    showToast,
    dismissToast,
    addRecentlyViewed,
    clearRecentlyViewed
  }
})
