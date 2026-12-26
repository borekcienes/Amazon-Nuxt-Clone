<script setup lang="ts">
const { deals, loading, fetchDeals } = useProducts()
await fetchDeals(24)

useSeoMeta({
  title: 'Günün Fırsatları — Amazon.com.tr Klon',
  description: 'Sınırlı süreli indirimler, flaş fırsatlar ve seçili kategorilerde avantajlı fiyatlar.',
  ogTitle: 'Günün Fırsatları — Amazon.com.tr Klon',
  ogDescription: 'Sınırlı süreli indirimler, flaş fırsatlar ve seçili kategorilerde avantajlı fiyatlar.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-[1380px] mx-auto px-3 sm:px-4 py-4 space-y-4">
    <div class="rounded-xl bg-gradient-to-r from-[#CC0C39] to-[#ff6a00] text-white p-6 shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold">Günün Fırsatları</h1>
        <p class="text-sm opacity-95 mt-1">Seçili ürünlerde sınırlı süreli gerçek indirimler.</p>
      </div>
      <div class="bg-white rounded-lg p-1">
        <MoleculesDealTimer />
      </div>
    </div>

    <div class="rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <OrganismsProductGrid :products="deals" :loading="loading" />
    </div>
  </div>
</template>
