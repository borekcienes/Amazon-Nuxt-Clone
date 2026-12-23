import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { FirebaseBundle } from '~/plugins/firebase.client'

const FAV_KEY = 'amazon_tr_favorites_v2'

function getFirebase(): FirebaseBundle | null {
  if (!import.meta.client) return null
  return (useNuxtApp().$firebase as FirebaseBundle | undefined) ?? null
}

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])
  const initialized = ref(false)

  const count = computed(() => productIds.value.length)

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function persistLocal(): void {
    if (!import.meta.client) return
    localStorage.setItem(FAV_KEY, JSON.stringify(productIds.value))
  }

  async function syncRemote(uid?: string): Promise<void> {
    if (!uid) return
    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await setDoc(doc(fb.db, 'favorites', uid), {
        productIds: productIds.value,
        updatedAt: new Date().toISOString()
      })
    }
  }

  async function initFavorites(uid?: string): Promise<void> {
    if (initialized.value || !import.meta.client) return
    const fb = getFirebase()
    if (uid && fb?.configured && fb.db) {
      const snap = await getDoc(doc(fb.db, 'favorites', uid))
      if (snap.exists()) {
        const data = snap.data() as { productIds?: string[] }
        productIds.value = data.productIds ?? []
        initialized.value = true
        return
      }
    }
    try {
      const raw = localStorage.getItem(FAV_KEY)
      if (raw) productIds.value = JSON.parse(raw) as string[]
    } catch {
      productIds.value = []
    }
    initialized.value = true
  }

  function toggleFavorite(productId: string, uid?: string): boolean {
    const exists = productIds.value.includes(productId)
    if (exists) {
      productIds.value = productIds.value.filter((id) => id !== productId)
    } else {
      productIds.value.unshift(productId)
    }
    persistLocal()
    void syncRemote(uid)
    return !exists
  }

  function removeFavorite(productId: string, uid?: string): void {
    productIds.value = productIds.value.filter((id) => id !== productId)
    persistLocal()
    void syncRemote(uid)
  }

  return {
    productIds,
    initialized,
    count,
    isFavorite,
    initFavorites,
    toggleFavorite,
    removeFavorite
  }
})
