import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  const cart = useCartStore()
  if (!cart.initialized) {
    await cart.initCart(auth.user?.uid)
  }
  if (cart.isEmpty) {
    return navigateTo('/cart')
  }
})
