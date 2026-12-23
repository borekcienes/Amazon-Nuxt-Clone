<script setup lang="ts">
import type { Product } from '~/types'
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const { fetchProductById } = useProducts()
const items = ref<Product[]>([])
const loading = ref(true)

async function loadHistory(): Promise<void> {
  loading.value = true
  const list = await Promise.all(ui.recentlyViewedIds.map((id) => fetchProductById(id)))
  items.value = list.filter((p): p is Product => p !== null)
  loading.value = false
}

function clearAll(): void {
  ui.clearRecentlyViewed()
  items.value = []
}

onMounted(() => {
  void loadHistory()
})

useSeoMeta({
  title: 'Gözatma Geçmişi — Amazon.com.tr Klon',
  description: 'Son görüntülediğiniz ürünler ve gözatma geçmişiniz.',
  ogTitle: 'Gözatma Geçmişi — Amazon.com.tr Klon',
  ogDescription: 'Son görüntülediğiniz ürünler ve gözatma geçmişiniz.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-6 space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-extrabold">Görüntülediğiniz Ürünler</h1>
        <p class="text-xs text-[#565959] dark:text-slate-400">Bu ürünler son zamanlarda görüntülediğiniz ürünlerdir.</p>
      </div>
      <AtomsBaseButton v-if="items.length > 0" variant="outline" size="sm" @click="clearAll">
        Geçmişi Temizle
      </AtomsBaseButton>
    </div>

    <div v-if="items.length > 0 || loading" class="rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <OrganismsProductGrid :products="items" :loading="loading" />
    </div>
    <MoleculesEmptyState
      v-else
      title="Gözatma geçmişiniz boş"
      description="Ürün detay sayfalarını ziyaret ettikçe incelediğiniz ürünler burada listelenir."
      cta-label="Ürünleri Keşfet"
      cta-to="/bestsellers"
    />
  </div>
</template>
