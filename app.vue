<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
import { useAuthStore } from '~/stores/auth'
import { useCartStore } from '~/stores/cart'
import { useFavoritesStore } from '~/stores/favorites'
import { useOrdersStore } from '~/stores/orders'

const ui = useUiStore()
const auth = useAuthStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const orders = useOrdersStore()

onMounted(async () => {
  ui.initTheme()
  await auth.initAuth()
  await Promise.all([
    cart.initCart(auth.user?.uid),
    favorites.initFavorites(auth.user?.uid),
    orders.initOrders(auth.user?.uid)
  ])
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
