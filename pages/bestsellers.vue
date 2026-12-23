<script setup lang="ts">
const { bestsellers, loading, fetchBestsellers } = useProducts()
await fetchBestsellers(24)

useSeoMeta({
  title: 'Çok Satanlar — Amazon.com.tr Klon',
  description: 'En çok tercih edilen elektronik, bilgisayar, kitap, moda ve ev yaşam ürünleri.',
  ogTitle: 'Çok Satanlar — Amazon.com.tr Klon',
  ogDescription: 'En çok tercih edilen elektronik, bilgisayar, kitap, moda ve ev yaşam ürünleri.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-4 space-y-4">
    <div class="rounded-xl bg-[#232F3E] text-white p-6 shadow">
      <span class="inline-block rounded bg-[#E67A00] px-2.5 py-0.5 text-xs font-bold mb-2">Saatlik Güncellenir</span>
      <h1 class="text-2xl font-extrabold">Amazon Çok Satanlar</h1>
      <p class="text-sm text-gray-200 mt-1">Satış verilerine göre en popüler ürünlerimiz.</p>
    </div>

    <div class="rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <OrganismsProductGrid :products="bestsellers" :loading="loading" />
    </div>
  </div>
</template>
