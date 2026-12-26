<script setup lang="ts">
const { bestsellers, loading, fetchBestsellers } = useProducts()
await fetchBestsellers(48)

const selectedCategory = ref('')

const sidebarCategories = [
  { label: 'Bahçe', slug: 'ev-yasam' },
  { label: 'Bebek', slug: 'oyuncak' },
  { label: 'Bilgisayar', slug: 'bilgisayar' },
  { label: 'Elektronik', slug: 'elektronik' },
  { label: 'Ev ve Yaşam', slug: 'ev-yasam' },
  { label: 'Evcil Hayvan Ürünleri', slug: 'ev-yasam' },
  { label: 'Gıda Ürünleri', slug: 'mutfak' },
  { label: 'Hediye Kartları', slug: 'hediye-kartlari', to: '/gift-cards' },
  { label: 'Kişisel Bakım ve Kozmetik', slug: 'kozmetik', to: '/premium-beauty' },
  { label: 'Kitap', slug: 'kitap' },
  { label: 'Moda', slug: 'moda' },
  { label: 'Mutfak', slug: 'mutfak' },
  { label: 'Müzik Enstrümanları ve DJ', slug: 'elektronik' },
  { label: 'Ofis ve Kırtasiye', slug: 'bilgisayar' },
  { label: 'Otomotiv', slug: 'spor' },
  { label: 'Oyuncak', slug: 'oyuncak' },
  { label: 'Sağlık ve Bakım', slug: 'kozmetik' },
  { label: 'Spor ve Outdoor', slug: 'spor' },
  { label: 'Video Oyunu ve Konsol', slug: 'oyuncak' },
  { label: 'Yapı Market', slug: 'ev-yasam' }
]

const activeLabel = ref('Tüm Kategoriler')

const filteredProducts = computed(() => {
  if (!selectedCategory.value) return bestsellers.value
  return bestsellers.value.filter(p => p.category === selectedCategory.value)
})

function selectCategory(label: string, slug: string): void {
  activeLabel.value = label
  selectedCategory.value = slug
}

function resetCategory(): void {
  activeLabel.value = 'Tüm Kategoriler'
  selectedCategory.value = ''
}

useSeoMeta({
  title: 'Çok Satanlar — Amazon.com.tr Klon',
  description: 'En çok tercih edilen elektronik, bilgisayar, kitap, moda ve ev yaşam ürünleri.',
  ogTitle: 'Çok Satanlar — Amazon.com.tr Klon',
  ogDescription: 'En çok tercih edilen elektronik, bilgisayar, kitap, moda ve ev yaşam ürünleri.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full bg-white dark:bg-slate-950 min-h-[70vh]">
    <!-- Top Tabs Strip (official Amazon.com.tr layout) -->
    <div class="w-full border-b border-gray-200 dark:border-slate-800 px-3 sm:px-5 flex items-center gap-6 text-xs sm:text-[13px]">
      <NuxtLink
        to="/bestsellers"
        class="py-2.5 font-bold text-[#0F1111] dark:text-white border-b-2 border-[#007185]"
      >
        Çok Satanlar
      </NuxtLink>
      <NuxtLink
        to="/new-releases"
        class="py-2.5 text-[#565959] dark:text-slate-300 hover:text-[#C7511F] border-b-2 border-transparent transition-colors"
      >
        Yeni Çıkan Ürünler
      </NuxtLink>
    </div>

    <div class="w-full px-3 sm:px-5 py-4">
      <!-- Page Title -->
      <div class="pb-4 border-b border-gray-200 dark:border-slate-800 mb-5">
        <h1 class="text-2xl sm:text-3xl font-extrabold text-[#0F1111] dark:text-white">Çok Satanlar</h1>
        <p class="text-xs sm:text-sm text-[#565959] dark:text-slate-400 mt-1">
          Satışlara göre en popüler ürünlerimiz. Sık sık güncellenir.
        </p>
      </div>

      <!-- Left Categories Sidebar + Right Ranked Grid -->
      <div class="flex flex-col md:flex-row gap-6 items-start">
        <aside class="w-full md:w-[215px] shrink-0 md:border-r md:border-gray-200 dark:md:border-slate-800 md:pr-4">
          <button
            type="button"
            class="text-left text-sm font-bold mb-1.5 hover:text-[#C7511F] transition-colors"
            :class="!selectedCategory ? 'text-[#0F1111] dark:text-white' : 'text-[#565959] dark:text-slate-400'"
            @click="resetCategory"
          >
            Tüm Kategoriler
          </button>
          <ul class="flex md:flex-col gap-x-4 gap-y-1 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0 text-[13px] md:pl-2">
            <li v-for="cat in sidebarCategories" :key="cat.label" class="shrink-0">
              <NuxtLink
                v-if="cat.to"
                :to="cat.to"
                class="block py-0.5 text-[#0F1111] dark:text-slate-200 hover:text-[#C7511F] whitespace-nowrap transition-colors"
              >
                {{ cat.label }}
              </NuxtLink>
              <button
                v-else
                type="button"
                class="block py-0.5 text-left whitespace-nowrap transition-colors hover:text-[#C7511F]"
                :class="activeLabel === cat.label ? 'font-bold text-[#C7511F]' : 'text-[#0F1111] dark:text-slate-200'"
                @click="selectCategory(cat.label, cat.slug)"
              >
                {{ cat.label }}
              </button>
            </li>
          </ul>
        </aside>

        <section class="flex-1 min-w-0 w-full">
          <div class="flex items-baseline justify-between gap-3 mb-4">
            <h2 class="text-lg sm:text-xl font-extrabold text-[#0F1111] dark:text-white">
              {{ selectedCategory ? `${activeLabel} Kategorisinde Çok Satanlar` : 'Tüm Kategorilerde Çok Satanlar' }}
            </h2>
            <span class="text-xs text-[#565959] dark:text-slate-400 shrink-0">
              {{ filteredProducts.length }} ürün
            </span>
          </div>

          <div v-if="loading" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            <div v-for="i in 6" :key="i" class="h-72 rounded-lg bg-gray-200 dark:bg-slate-800 animate-pulse" />
          </div>

          <div v-else-if="filteredProducts.length" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            <div
              v-for="(item, idx) in filteredProducts"
              :key="item.id"
              class="relative border border-gray-200 dark:border-slate-800 rounded-md bg-white dark:bg-slate-900 overflow-hidden card-lift flex flex-col"
            >
              <span class="inline-flex items-center self-start bg-[#C45500] text-white text-xs font-extrabold px-2 py-0.5 rounded-br">
                #{{ idx + 1 }}
              </span>
              <div class="flex-1">
                <MoleculesProductCard :product="item" />
              </div>
            </div>
          </div>

          <div v-else class="rounded-lg border border-gray-200 dark:border-slate-800 p-8 text-center text-sm text-[#565959] dark:text-slate-400">
            Bu kategoride henüz çok satan ürün bulunamadı.
            <button type="button" class="block mx-auto mt-2 font-bold text-[#007185] hover:underline" @click="resetCategory">
              Tüm kategorileri göster
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
