<script setup lang="ts">
const { searchProducts, loading } = useProducts()
const products = ref(await searchProducts({ category: 'kozmetik', limit: 12 }))

const subTabs = [
  'Kişisel Bakım ve Kozmetik',
  'Makyaj',
  'Cilt Bakım',
  'Saç Bakım',
  'Banyo ve Vücut Bakımı',
  'Tıraş ve Epilasyon',
  'Makyaj ve Kozmetik Ürünleri',
  'Manikür ve Pedikür'
]

const tiles = [
  { label: 'Cilt Bakım', bg: 'from-[#e9d8a6] to-[#d4a373]' },
  { label: 'Makyaj', bg: 'from-[#9d4edd] to-[#c77dff]' },
  { label: 'Saç Bakım', bg: 'from-[#f28482] to-[#f5cac3]' },
  { label: 'Parfüm', bg: 'from-[#6d597a] to-[#b56576]' },
  { label: 'Erkek Bakım', bg: 'from-[#1d3557] to-[#457b9d]' },
  { label: 'Kore Bakım', bg: 'from-[#e07a5f] to-[#f4a261]' }
]

useSeoMeta({
  title: 'Premium Kişisel Bakım ve Kozmetik — Amazon.com.tr Klon',
  description: 'Cilt bakım, makyaj, saç bakım, parfüm ve seçkin kişisel bakım ürünleri.',
  ogTitle: 'Premium Kişisel Bakım ve Kozmetik — Amazon.com.tr Klon',
  ogDescription: 'Cilt bakım, makyaj, saç bakım, parfüm ve seçkin kişisel bakım ürünleri.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full">
    <!-- Secondary Category Sub-strip (matches live screenshot) -->
    <div class="w-full bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-3 sm:px-5 py-2 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs">
      <NuxtLink
        v-for="(tab, idx) in subTabs"
        :key="tab"
        to="/category/kozmetik"
        class="shrink-0 whitespace-nowrap transition-colors hover:text-[#C7511F]"
        :class="idx === 0 ? 'font-extrabold text-[#0F1111] dark:text-white' : 'text-gray-600 dark:text-gray-300'"
      >
        {{ tab }}
      </NuxtLink>
    </div>

    <div class="w-full px-3 sm:px-4 lg:px-5 py-4 space-y-5">
      <!-- Full-width Hero Banner -->
      <div class="rounded-xl bg-gradient-to-r from-[#4a1c40] via-[#a35d6a] to-[#f6bd9a] text-white px-6 sm:px-10 py-10 sm:py-14 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden">
        <div>
          <h1 class="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
            Premium Kişisel<br>Bakım ve Kozmetik
          </h1>
          <p class="text-sm sm:text-base opacity-95 mt-2">Öne çıkan bakım rutinleri ve seçkin kozmetik markalarını keşfedin.</p>
        </div>
        <NuxtLink to="/category/kozmetik" class="shrink-0">
          <span class="inline-flex items-center rounded-full bg-white text-[#4a1c40] px-5 py-2.5 text-sm font-extrabold shadow-lg hover:scale-[1.03] transition-transform">
            Koleksiyonu Keşfet →
          </span>
        </NuxtLink>
      </div>

      <!-- 6 Equal Square Category Tiles across full width -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <NuxtLink
          v-for="t in tiles"
          :key="t.label"
          to="/category/kozmetik"
          class="rounded-xl overflow-hidden bg-white dark:bg-slate-900 shadow-sm card-lift group"
        >
          <div class="h-44 sm:h-52 bg-gradient-to-br flex items-center justify-center p-3 tile-zoom" :class="t.bg">
            <img src="/images/products/kozmetik.jpg" :alt="t.label" class="h-32 w-32 sm:h-36 sm:w-36 object-contain rounded-lg bg-white/95 p-2 shadow-md">
          </div>
          <p class="py-2 text-center text-xs sm:text-sm font-bold text-[#0F1111] dark:text-slate-100 group-hover:text-[#C7511F] transition-colors">
            {{ t.label }}
          </p>
        </NuxtLink>
      </div>

      <!-- Full-width Promo Strip -->
      <div class="rounded-xl bg-gradient-to-r from-[#5a3e2b] via-[#7c563a] to-[#8c6239] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 shadow">
        <div class="flex flex-wrap items-center gap-3">
          <span class="rounded-full bg-white text-[#5a3e2b] px-4 py-1 text-xs sm:text-sm font-extrabold">Premium Mağazası</span>
          <span class="text-lg sm:text-2xl font-extrabold">Premium markaları keşfet</span>
        </div>
        <NuxtLink to="/category/kozmetik" class="text-xs sm:text-sm font-bold underline underline-offset-2">Tüm ürünleri gör →</NuxtLink>
      </div>

      <div class="rounded-xl bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <h2 class="text-lg sm:text-xl font-extrabold mb-4">Markaya göre incele &amp; öne çıkanlar</h2>
        <OrganismsProductGrid :products="products" :loading="loading" />
      </div>
    </div>
  </div>
</template>
