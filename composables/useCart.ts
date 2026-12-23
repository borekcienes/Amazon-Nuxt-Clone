import type { Product } from '~/types'
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'

export function useCart() {
  const cart = useCartStore()
  const auth = useAuthStore()
  const ui = useUiStore()

  function addToCart(product: Product, quantity = 1, variants: Record<string, string> = {}): void {
    cart.addItem(product, quantity, variants, auth.user?.uid)
    ui.showToast('Ürün sepetinize eklendi.', 'success')
    ui.isMiniCartOpen = true
  }

  function removeFromCart(productId: string): void {
    cart.removeItem(productId, auth.user?.uid)
    ui.showToast('Ürün sepetten kaldırıldı.', 'info')
  }

  function updateQty(productId: string, quantity: number): void {
    cart.updateQuantity(productId, quantity, auth.user?.uid)
  }

  function toggleGift(productId: string): void {
    cart.toggleGift(productId, auth.user?.uid)
  }

  function saveForLater(productId: string): void {
    cart.saveForLaterItem(productId, auth.user?.uid)
    ui.showToast('Ürün daha sonra almak üzere kaydedildi.', 'info')
  }

  function moveSavedToCart(productId: string): void {
    cart.moveToCart(productId, auth.user?.uid)
    ui.showToast('Ürün sepete taşındı.', 'success')
  }

  function removeSaved(productId: string): void {
    cart.removeSaved(productId, auth.user?.uid)
  }

  function clear(): void {
    cart.clearCart(auth.user?.uid)
  }

  return {
    items: computed(() => cart.items),
    savedForLater: computed(() => cart.savedForLater),
    totalQuantity: computed(() => cart.totalQuantity),
    subtotal: computed(() => cart.subtotal),
    shippingCost: computed(() => cart.shippingCost),
    isEmpty: computed(() => cart.isEmpty),
    qualifiesForFreeShipping: computed(() => cart.qualifiesForFreeShipping),
    amountLeftForFreeShipping: computed(() => cart.amountLeftForFreeShipping),
    addToCart,
    removeFromCart,
    updateQty,
    toggleGift,
    saveForLater,
    moveSavedToCart,
    removeSaved,
    clear
  }
}
