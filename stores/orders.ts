import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { collection, doc, getDocs, setDoc } from 'firebase/firestore'
import type { Address, CartItem, Order } from '~/types'
import { generateOrderNumber, getDeliveryDateLabel } from '~/utils/format'
import type { FirebaseBundle } from '~/plugins/firebase.client'

const ORDERS_KEY = 'amazon_tr_orders_v2'

function getFirebase(): FirebaseBundle | null {
  if (!import.meta.client) return null
  return (useNuxtApp().$firebase as FirebaseBundle | undefined) ?? null
}

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref<Order[]>([])
  const lastOrder = ref<Order | null>(null)
  const initialized = ref(false)

  const orderCount = computed(() => orders.value.length)

  function persistLocal(): void {
    if (!import.meta.client) return
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.value))
  }

  async function initOrders(uid?: string): Promise<void> {
    if (initialized.value || !import.meta.client) return
    const fb = getFirebase()
    if (uid && fb?.configured && fb.db) {
      const snap = await getDocs(collection(fb.db, 'orders'))
      orders.value = snap.docs
        .map((d) => d.data() as Order)
        .filter((o) => o.userId === uid)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      initialized.value = true
      return
    }
    try {
      const raw = localStorage.getItem(ORDERS_KEY)
      if (raw) {
        orders.value = JSON.parse(raw) as Order[]
      }
    } catch {
      orders.value = []
    }
    initialized.value = true
  }

  function getOrderById(id: string): Order | undefined {
    return orders.value.find((o) => o.id === id)
  }

  async function createOrder(payload: {
    userId: string
    items: CartItem[]
    subtotal: number
    shippingCost: number
    discountAmount: number
    paymentMethod: string
    shippingAddress: Address
    promoCode?: string
    deliveryDays: number
  }): Promise<Order> {
    const order: Order = {
      id: `ord-${Date.now()}`,
      userId: payload.userId,
      orderNumber: generateOrderNumber(),
      items: payload.items.map((item) => ({
        productId: item.productId,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        seller: item.seller,
        selectedVariants: item.selectedVariants
      })),
      subtotal: payload.subtotal,
      shippingCost: payload.shippingCost,
      discountAmount: payload.discountAmount,
      total: Math.max(0, payload.subtotal + payload.shippingCost - payload.discountAmount),
      status: 'Hazırlanıyor',
      paymentMethod: payload.paymentMethod,
      shippingAddress: payload.shippingAddress,
      createdAt: new Date().toISOString(),
      estimatedDelivery: getDeliveryDateLabel(payload.deliveryDays),
      promoCode: payload.promoCode
    }

    orders.value.unshift(order)
    lastOrder.value = order

    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await setDoc(doc(fb.db, 'orders', order.id), order)
    } else {
      persistLocal()
    }
    return order
  }

  async function cancelOrder(id: string): Promise<void> {
    const target = orders.value.find((o) => o.id === id)
    if (!target || target.status === 'Teslim Edildi') return
    target.status = 'İptal Edildi'
    const fb = getFirebase()
    if (fb?.configured && fb.db) {
      await setDoc(doc(fb.db, 'orders', id), target, { merge: true })
    } else {
      persistLocal()
    }
  }

  return {
    orders,
    lastOrder,
    initialized,
    orderCount,
    initOrders,
    getOrderById,
    createOrder,
    cancelOrder
  }
})
