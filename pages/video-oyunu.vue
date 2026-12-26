<script setup lang="ts">
const { searchProducts, loading } = useProducts()
const rawProducts = ref(await searchProducts({ category: 'oyuncak', limit: 12 }))

const onlyPrime = ref(false)
const onlyFreeShipping = ref(false)
const selectedSub = ref('')
const selectedBrands = ref<string[]>([])
const activeSlide = ref(0)

const subStrip = ['Çok Satanlar', 'PlayStation 4', 'Nintendo Switch', 'Xbox One', 'PC Oyunları', 'Sanal Gerçeklik']
const sidebarCats = [
  'Xbox Series X ve S',
  'PlayStation 5',
  'Nintendo Switch 2',
  'Nintendo Switch',
  'Xbox One',
  'PlayStation 4',
  'PC',
  'Eski Sistemler',
  'Elde Taşınabilir Oyun Sistemleri'
]
const brandFilters = ['PlayStation', 'Logitech G', 'Xbox', 'SteelSeries', 'Nintendo', 'Toshiba', 'Razer']

const featuredBrands = [
  { name: 'PlayStation', color: 'text-[#003791]', ring: 'border-blue-100 bg-blue-50/50' },
  { name: 'Xbox', color: 'text-[#107C10]', ring: 'border-emerald-100 bg-emerald-50/50' }
]

const filteredProducts = computed(() => {
  return rawProducts.value.filter((p) => {
    if (onlyPrime.value && !p.isPrime) return false
    if (onlyFreeShipping.value && p.price < 500 && !p.isPrime) return false
    return true
  })
})

function toggleBrand(brand: string): void {
  const idx = selectedBrands.value.indexOf(brand)
  if (idx >= 0) selectedBrands.value.splice(idx, 1)
  else selectedBrands.value.push(brand)
}

useSeoMeta({
  title: 'Video Oyunu ve Konsol — Amazon.com.tr Klon',
  description: 'PlayStation 5, Xbox Series X, Nintendo Switch, PC oyunları ve aksesuarları.',
  ogTitle: 'Video Oyunu ve Konsol — Amazon.com.tr Klon',
  ogDescription: 'PlayStation 5, Xbox Series X, Nintendo Switch, PC oyunları ve aksesuarları.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full bg-white dark:bg-slate-950 min-h-[75vh]">
    <!-- Top Sub-category Strip -->
    <div class="w-full border-b border-gray-200 dark:border-slate-800 px-3 sm:px-5 py-2 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs">
      <button
        type="button"
        class="shrink-0 font-bold text-[#0F1111] dark:text-white whitespace-nowrap"
        @click="selectedSub = ''"
      >
        Video Oyunu ve Konsol
      </button>
      <button
        v-for="tab in subStrip"
        :key="tab"
        type="button"
        class="shrink-0 whitespace-nowrap transition-colors hover:text-[#C7511F]"
        :class="selectedSub === tab ? 'font-bold text-[#C7511F]' : 'text-[#565959] dark:text-slate-300'"
        @click="selectedSub = tab"
      >
        {{ tab }}
      </button>
    </div>

    <div class="w-full px-3 sm:px-5 py-4 flex flex-col lg:flex-row gap-6 items-start">
      <!-- Left Filter Sidebar -->
      <aside class="w-full lg:w-[210px] shrink-0 lg:border-r lg:border-gray-200 dark:lg:border-slate-800 lg:pr-4 space-y-5 text-xs">
        <div>
          <p class="font-bold text-[13px] mb-1.5">Kategori</p>
          <p class="font-bold text-[#0F1111] dark:text-white mb-1">‹ Video Oyunu ve Konsol</p>
          <ul class="space-y-1 pl-2 text-[#0F1111] dark:text-slate-300">
            <li v-for="c in sidebarCats" :key="c">
              <button
                type="button"
                class="text-left hover:text-[#C7511F] transition-colors"
                :class="selectedSub === c ? 'font-bold text-[#C7511F]' : ''"
                @click="selectedSub = c"
              >
                ‹ {{ c }}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p class="font-bold text-[13px] mb-1.5">Amazon Prime</p>
          <label class="flex items-center gap-2 cursor-pointer">
            <input v-model="onlyPrime" type="checkbox" class="accent-[#007185]">
            <span class="font-extrabold text-[#00A8E1]">✓ prime</span>
          </label>
        </div>

        <div>
          <p class="font-bold text-[13px] mb-1.5">Ücretsiz Kargoya Uygun</p>
          <label class="flex items-start gap-2 cursor-pointer">
            <input v-model="onlyFreeShipping" type="checkbox" class="accent-[#007185] mt-0.5">
            <span>500 TL Üzeri Kargo BEDAVA</span>
          </label>
          <p class="text-[11px] text-[#565959] dark:text-slate-400 mt-1">
            Amazon tarafından gönderilen ürünlerde geçerlidir.
          </p>
        </div>

        <div>
          <p class="font-bold text-[13px] mb-1.5">Müşteri Yorumu</p>
          <p class="text-[#DE7921] font-bold">★★★★☆ <span class="text-[#0F1111] dark:text-slate-300 font-normal">ve Üzeri</span></p>
        </div>

        <div>
          <p class="font-bold text-[13px] mb-1.5">Markalar</p>
          <ul class="space-y-1.5">
            <li v-for="b in brandFilters" :key="b">
              <label class="flex items-center gap-2 cursor-pointer hover:text-[#C7511F]">
                <input
                  type="checkbox"
                  class="accent-[#007185]"
                  :checked="selectedBrands.includes(b)"
                  @change="toggleBrand(b)"
                >
                <span>{{ b }}</span>
              </label>
            </li>
          </ul>
        </div>
      </aside>

      <!-- Right Main Content -->
      <div class="flex-1 min-w-0 w-full space-y-6">
        <div>
          <h1 class="text-2xl sm:text-[28px] font-bold text-[#0F1111] dark:text-white">
            {{ selectedSub ? `Video Oyunu ve Konsol — ${selectedSub}` : 'Video Oyunu ve Konsol' }}
          </h1>
          <p class="text-xs text-[#565959] dark:text-slate-400 mt-1 leading-relaxed">
            Popüler ve son çıkan oyun ve oyun aksesuarlarını
            <span class="text-[#007185]">PlayStation 5</span>,
            <span class="text-[#007185]">Xbox Series X</span>,
            <span class="text-[#007185]">Nintendo Switch</span> ve
            <span class="text-[#007185]">PC Oyunları</span> kategorilerinde bulabilirsiniz.
          </p>
        </div>

        <!-- Öne çıkan markalar (PlayStation, Xbox) -->
        <section>
          <h2 class="text-lg font-bold text-[#0F1111] dark:text-white mb-4">Öne çıkan markalar</h2>
          <div class="flex items-center gap-6">
            <button
              v-for="brand in featuredBrands"
              :key="brand.name"
              type="button"
              class="flex flex-col items-center gap-2 group"
              @click="toggleBrand(brand.name)"
            >
              <div
                class="h-24 w-24 rounded-full border-2 flex items-center justify-center p-3 transition-transform group-hover:scale-105 shadow-sm"
                :class="[brand.ring, selectedBrands.includes(brand.name) ? 'ring-2 ring-[#007185]' : '']"
              >
                <span class="text-sm font-extrabold text-center leading-tight" :class="brand.color">
                  {{ brand.name }}
                </span>
              </div>
              <span class="text-xs font-medium text-[#0F1111] dark:text-slate-200">{{ brand.name }}</span>
            </button>
          </div>
        </section>

        <!-- Wide Hero Gaming Banner with REAL 4-controller artwork -->
        <section>
          <div class="relative rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 shadow-md min-h-[220px] sm:min-h-[260px] flex items-center justify-end bg-[#002a8f]">
            <img
              src="/images/gaming/banner.jpg"
              alt="PlayStation ve konsol kontrolcüleri"
              class="absolute inset-0 w-full h-full object-cover object-left"
            >
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-[#002a8f]/40 to-[#002a8f]/95" />
            <div class="relative z-10 p-6 sm:p-10 text-right text-white space-y-2.5 max-w-md">
              <p class="text-xs font-bold tracking-widest uppercase opacity-90">△ ○ × □</p>
              <h2 class="text-2xl sm:text-4xl font-extrabold leading-tight">
                PlayStation'da<br>Yeni Yıl
              </h2>
              <div class="inline-block bg-white text-[#003791] px-4 py-1 text-xs sm:text-sm font-extrabold rounded">
                18 - 31 Aralık
              </div>
              <div class="pt-1">
                <NuxtLink to="/deals" class="inline-flex items-center rounded-full bg-white text-[#003791] px-5 py-1.5 text-xs sm:text-sm font-extrabold hover:bg-[#FFD814] hover:text-[#0F1111] transition-colors shadow">
                  Şimdi Keşfet
                </NuxtLink>
              </div>
            </div>
          </div>
          <!-- Carousel dots -->
          <div class="flex items-center justify-center gap-2 mt-3">
            <button
              v-for="dot in 3"
              :key="dot"
              type="button"
              :aria-label="`Slayt ${dot}`"
              class="h-2.5 w-2.5 rounded-full transition-colors"
              :class="activeSlide === dot - 1 ? 'bg-[#565959]' : 'bg-gray-300 dark:bg-slate-700'"
              @click="activeSlide = dot - 1"
            />
          </div>
        </section>

        <!-- Öne çıkan kategoriler + Ürün Listesi -->
        <section class="space-y-4">
          <h2 class="text-lg font-bold text-[#0F1111] dark:text-white">Öne çıkan kategoriler</h2>
          <OrganismsProductGrid :products="filteredProducts" :loading="loading" />
        </section>
      </div>
    </div>
  </div>
</template>
