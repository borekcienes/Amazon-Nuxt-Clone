<script setup lang="ts">
import type { Product } from '~/types'
import { useFavoritesStore } from '~/stores/favorites'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const fav = useFavoritesStore()
const { fetchProductById } = useProducts()
const items = ref<Product[]>([])
const loading = ref(true)

async function loadFavProducts(): Promise<void> {
  loading.value = true
  const results = await Promise.all(fav.productIds.map((id) => fetchProductById(id)))
  items.value = results.filter((p): p is Product => p !== null)
  loading.value = false
}

watch(() => fav.productIds.length, () => {
  void loadFavProducts()
})

onMounted(() => {
  void loadFavProducts()
})

useHead({ title: 'Favorilerim — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-4">
    <h1 class="text-xl font-bold">Favorilerim ({{ fav.count }})</h1>
    <OrganismsProductGrid v-if="fav.count > 0 || loading" :products="items" :loading="loading" />
    <MoleculesEmptyState
      v-else
      title="Favori listeniz boş"
      description="Beğendiğiniz ürünlerin üzerindeki kalp simgesine tıklayarak buraya ekleyebilirsiniz."
      cta-label="Fırsatları Keşfet"
      cta-to="/deals"
    />
  </div>
</template>
