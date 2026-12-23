import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, Product } from '~/types'
import type { FirebaseBundle } from '~/plugins/firebase.client'

const CART_KEY = 'amazon_tr_cart_v2'
const SAVED_KEY = 'amazon_tr_saved_v2'
export const FREE_SHIPPING_THRESHOLD = 350
export const STANDARD_SHIPPING_FEE = 49.9

function getFirebase(): FirebaseBundle | null {
  if (!import.meta.client) return null
  return (useNuxtApp().$firebase as FirebaseBundle | undefined) ?? null
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const savedForLater = ref<CartItem[]>([])
  const initialized = ref(false)

  const totalQuantity = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const qualifiesForFreeShipping = computed(() => subtotal.value >= FREE_SHIPPING_THRESHOLD)
  const shippingCost = computed(() => {
    if (items.value.length === 0) return 0
    return qualifiesForFreeShipping.value ? 0 : STANDARD_SHIPPING_FEE
  })
  const amountLeftForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value))

  function persistLocal(): void {
    if (!import.meta.client) return
    localStorage.setItem(CART_KEY, JSON.stringify(items.value))
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedForLater.value))
  }

  async function syncRemote(uid?: string): Promise<void> {
    if (!uid) return
    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await setDoc(doc(fb.db, 'carts', uid), {
        items: items.value,
        savedForLater: savedForLater.value,
        updatedAt: new Date().toISOString()
      })
    }
  }

  async function initCart(uid?: string): Promise<void> {
    if (initialized.value || !import.meta.client) return
    const fb = getFirebase()
    if (uid && fb?.configured && fb.db) {
      const snap = await getDoc(doc(fb.db, 'carts', uid))
      if (snap.exists()) {
        const data = snap.data() as { items?: CartItem[]; savedForLater?: CartItem[] }
        items.value = data.items ?? []
        savedForLater.value = data.savedForLater ?? []
        initialized.value = true
        return
      }
    }
    try {
      const rawCart = localStorage.getItem(CART_KEY)
      const rawSaved = localStorage.getItem(SAVED_KEY)
      if (rawCart) items.value = JSON.parse(rawCart) as CartItem[]
      if (rawSaved) savedForLater.value = JSON.parse(rawSaved) as CartItem[]
    } catch {
      items.value = []
      savedForLater.value = []
    }
    initialized.value = true
  }

  function addItem(
    product: Product,
    quantity = 1,
    selectedVariants: Record<string, string> = {},
    uid?: string
  ): void {
    const variantKey = JSON.stringify(selectedVariants)
    const existing = items.value.find(
      (i) => i.productId === product.id && JSON.stringify(i.selectedVariants) === variantKey
    )

    if (existing) {
      existing.quantity = Math.min(10, existing.quantity + quantity)
    } else {
      items.value.unshift({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0] ?? '',
        brand: product.brand,
        seller: product.seller,
        isPrime: product.isPrime,
        quantity: Math.min(10, quantity),
        selectedVariants,
        isGift: false,
        addedAt: new Date().toISOString()
      })
    }

    persistLocal()
    void syncRemote(uid)
  }

  function updateQuantity(productId: string, quantity: number, uid?: string): void {
    const target = items.value.find((i) => i.productId === productId)
    if (!target) return
    if (quantity <= 0) {
      removeItem(productId, uid)
      return
    }
    target.quantity = Math.min(10, quantity)
    persistLocal()
    void syncRemote(uid)
  }

  function toggleGift(productId: string, uid?: string): void {
    const target = items.value.find((i) => i.productId === productId)
    if (!target) return
    target.isGift = !target.isGift
    persistLocal()
    void syncRemote(uid)
  }

  function removeItem(productId: string, uid?: string): void {
    items.value = items.value.filter((i) => i.productId !== productId)
    persistLocal()
    void syncRemote(uid)
  }

  function saveForLaterItem(productId: string, uid?: string): void {
    const target = items.value.find((i) => i.productId === productId)
    if (!target) return
    items.value = items.value.filter((i) => i.productId !== productId)
    savedForLater.value.unshift(target)
    persistLocal()
    void syncRemote(uid)
  }

  function moveToCart(productId: string, uid?: string): void {
    const target = savedForLater.value.find((i) => i.productId === productId)
    if (!target) return
    savedForLater.value = savedForLater.value.filter((i) => i.productId !== productId)
    items.value.unshift(target)
    persistLocal()
    void syncRemote(uid)
  }

  function removeSaved(productId: string, uid?: string): void {
    savedForLater.value = savedForLater.value.filter((i) => i.productId !== productId)
    persistLocal()
    void syncRemote(uid)
  }

  function clearCart(uid?: string): void {
    items.value = []
    persistLocal()
    void syncRemote(uid)
  }

  return {
    items,
    savedForLater,
    initialized,
    totalQuantity,
    subtotal,
    isEmpty,
    qualifiesForFreeShipping,
    shippingCost,
    amountLeftForFreeShipping,
    initCart,
    addItem,
    updateQuantity,
    toggleGift,
    removeItem,
    saveForLaterItem,
    moveToCart,
    removeSaved,
    clearCart
  }
})
