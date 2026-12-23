<script setup lang="ts">
const { searchProducts } = useProducts()
const items = ref(await searchProducts({ sort: 'rating', limit: 24 }))

useSeoMeta({
  title: 'Yeni Çıkanlar — Amazon.com.tr Klon',
  description: 'En yeni gelen ürünler ve kategorilere göre yeni çıkanlar.',
  ogTitle: 'Yeni Çıkanlar — Amazon.com.tr Klon',
  ogDescription: 'En yeni gelen ürünler ve kategorilere göre yeni çıkanlar.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-4 space-y-4">
    <div class="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-gray-200 dark:border-slate-700">
      <div class="flex items-center gap-4 border-b border-gray-200 dark:border-slate-700 pb-2 mb-3 text-sm">
        <NuxtLink to="/bestsellers" class="text-[#565959] dark:text-slate-400 hover:text-[#0F1111]">Çok Satanlar</NuxtLink>
        <span class="font-bold border-b-2 border-[#FF9900] pb-2 -mb-[9px]">Yeni Çıkanlar</span>
      </div>
      <h1 class="text-2xl font-extrabold">Yeni Gelen Ürünler</h1>
      <p class="text-xs text-[#565959] dark:text-slate-400 mt-1">Popüler yeni çıkan ve yüksek puanlı ürünlerimiz.</p>
    </div>

    <div class="rounded-xl bg-white dark:bg-slate-900 p-4 shadow-sm">
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <div v-for="(item, idx) in items" :key="item.id" class="relative">
          <span class="absolute top-2 left-2 z-10 rounded-br-lg bg-[#E67A00] text-white text-[11px] font-extrabold px-2 py-0.5 shadow">
            #{{ idx + 1 }}
          </span>
          <OrganismsProductCard :product="item" />
        </div>
      </div>
    </div>
  </div>
</template>
