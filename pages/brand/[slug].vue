<script setup lang="ts">
import type { Product } from '~/types'

const route = useRoute()
const slug = computed<string>(() => String(route.params.slug || ''))
const { brands, loading, fetchBrands, searchProducts } = useProducts()

const products = ref<Product[]>([])
const brand = computed(() => brands.value.find((b) => b.slug === slug.value))

async function loadBrand(): Promise<void> {
  await fetchBrands()
  products.value = await searchProducts({ brand: slug.value, limit: 24 })
}

await loadBrand()

watch(slug, () => {
  void loadBrand()
})

useSeoMeta({
  title: () => `${brand.value?.name || 'Marka Mağazası'} — Amazon.com.tr Klon`,
  description: () => brand.value?.description || 'Resmi marka mağazası ve öne çıkan ürünler.',
  ogTitle: () => `${brand.value?.name || 'Marka Mağazası'} — Amazon.com.tr Klon`,
  ogDescription: () => brand.value?.description || 'Resmi marka mağazası ve öne çıkan ürünler.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-4 space-y-4">
    <MoleculesBreadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Markalar', to: '/search' }, { label: brand?.name || slug }]" />

    <div
      class="rounded-xl p-6 text-white shadow"
      :style="{ backgroundColor: brand?.accentColor || '#232F3E' }"
    >
      <span class="text-xs uppercase tracking-wider opacity-90">Resmi Marka Mağazası</span>
      <h1 class="text-2xl sm:text-3xl font-extrabold mt-1">{{ brand?.name || slug }}</h1>
      <p class="text-sm opacity-95 mt-1 max-w-2xl">{{ brand?.description }}</p>
      <p v-if="brand" class="text-xs mt-2 opacity-80">Menşei: {{ brand.country }} • {{ products.length }} ürün listeleniyor</p>
    </div>

    <div class="rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <OrganismsProductGrid :products="products" :loading="loading" />
    </div>
  </div>
</template>
