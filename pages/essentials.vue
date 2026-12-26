<script setup lang="ts">
const { searchProducts, loading } = useProducts()
const items = ref(await searchProducts({ category: 'ev-yasam', limit: 16 }))

useSeoMeta({
  title: 'Günlük İhtiyaçlar — Amazon.com.tr Klon',
  description: 'Ev, bakım, temizlik ve günlük ihtiyaçlarda avantajlı fiyatlar.',
  ogTitle: 'Günlük İhtiyaçlar — Amazon.com.tr Klon',
  ogDescription: 'Ev, bakım, temizlik ve günlük ihtiyaçlarda avantajlı fiyatlar.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-[1280px] mx-auto px-3 sm:px-4 py-4 space-y-4">
    <div class="rounded-xl bg-gradient-to-r from-[#ff6a00] to-[#ff9900] text-white p-6 shadow">
      <h1 class="text-2xl sm:text-3xl font-extrabold">Günlük İhtiyaçlar</h1>
      <p class="text-sm opacity-95 mt-1">Ne lazımsa kapında, evde eksik bırakma. Prime üyelerine özel 1000 TL ve üzeri %10 indirim!</p>
    </div>

    <div class="rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <h2 class="text-lg font-bold mb-3">Çok Al & Az Öde</h2>
      <OrganismsProductGrid :products="items" :loading="loading" />
    </div>
  </div>
</template>
