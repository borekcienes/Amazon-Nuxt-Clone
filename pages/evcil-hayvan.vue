<script setup lang="ts">
const { searchProducts, loading } = useProducts()
const rawProducts = ref(await searchProducts({ category: 'ev-yasam', limit: 12 }))

const onlyPrime = ref(false)
const onlyFreeShipping = ref(false)
const selectedSub = ref('')
const selectedBrands = ref<string[]>([])

const subStrip = ['Kediler', 'Köpekler', 'Balıklar', 'Kuşlar', 'Kemirgenler ve Küçük Hayvanlar', 'Sürüngenler']
const sidebarCats = ['Atlar', 'Balıklar ve Su Canlıları', 'Kediler', 'Kemirgenler ve Küçük Hayvanlar', 'Köpekler', 'Kuşlar', 'Sürüngenler']
const brandFilters = ['PRO PLAN', 'Royal Canin', 'Felix', 'Proline', 'Enjoy', 'Reflex', 'Gourmet', 'GimCat', 'Ever Clean', "Hill's"]

const featuredBrands = [
  { name: 'PawPaw', color: 'text-[#1e3a8a]', ring: 'border-blue-100 bg-blue-50/50' },
  { name: 'Royal Canin', color: 'text-[#c8102e]', ring: 'border-red-100 bg-red-50/40' },
  { name: "Hill's", color: 'text-[#003da5]', ring: 'border-sky-100 bg-sky-50/50' },
  { name: 'Pro Plan', color: 'text-[#111827]', ring: 'border-gray-200 bg-gray-50' },
  { name: 'Neutron', color: 'text-[#0f172a]', ring: 'border-gray-200 bg-white' },
  { name: 'Mystic', color: 'text-[#1d4ed8]', ring: 'border-indigo-100 bg-indigo-50/50' }
]

const featuredCategories = [
  { label: 'Kediler', image: '/images/pets/kediler.jpg' },
  { label: 'Köpekler', image: '/images/pets/kopekler.jpg' },
  { label: 'Balıklar', image: '/images/pets/baliklar.jpg' },
  { label: 'Kuşlar', image: '/images/pets/kuslar.jpg' },
  { label: 'Kemirgenler', image: '/images/pets/kemirgenler.jpg' },
  { label: 'Sürüngenler', image: '/images/pets/surungenler.jpg' }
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
  title: 'Evcil Hayvan — Amazon.com.tr Klon',
  description: 'Kedi, köpek, balık, kuş ve küçük hayvan ürünleri; öne çıkan markalar ve beslenme fırsatları.',
  ogTitle: 'Evcil Hayvan — Amazon.com.tr Klon',
  ogDescription: 'Kedi, köpek, balık, kuş ve küçük hayvan ürünleri; öne çıkan markalar ve beslenme fırsatları.',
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
        Evcil Hayvan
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
          <p class="font-bold text-[#0F1111] dark:text-white mb-1 pl-1">Evcil Hayvan Ürünleri</p>
          <ul class="space-y-1 pl-3 text-[#0F1111] dark:text-slate-300">
            <li v-for="c in sidebarCats" :key="c">
              <button
                type="button"
                class="text-left hover:text-[#C7511F] transition-colors"
                :class="selectedSub === c ? 'font-bold text-[#C7511F]' : ''"
                @click="selectedSub = c"
              >
                {{ c }}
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

        <div>
          <p class="font-bold text-[13px] mb-1.5">Müşteri Yorumu</p>
          <p class="text-[#DE7921] font-bold">★★★★☆ <span class="text-[#0F1111] dark:text-slate-300 font-normal">ve Üzeri</span></p>
        </div>
      </aside>

      <!-- Right Main Content -->
      <div class="flex-1 min-w-0 w-full space-y-6">
        <div class="flex items-baseline justify-between gap-2">
          <h1 class="text-2xl sm:text-[28px] font-bold text-[#0F1111] dark:text-white">
            {{ selectedSub ? `Evcil Hayvan — ${selectedSub}` : 'Evcil Hayvan' }}
          </h1>
          <button
            v-if="selectedSub || onlyPrime || onlyFreeShipping || selectedBrands.length"
            type="button"
            class="text-xs font-semibold text-[#007185] hover:underline"
            @click="selectedSub = ''; onlyPrime = false; onlyFreeShipping = false; selectedBrands = []"
          >
            Filtreleri temizle
          </button>
        </div>

        <!-- Öne çıkan markalar -->
        <section>
          <h2 class="text-lg font-bold text-[#0F1111] dark:text-white mb-4">Öne çıkan markalar</h2>
          <div class="grid grid-cols-3 sm:grid-cols-6 gap-4 max-w-[900px]">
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
                <span class="text-xs sm:text-sm font-extrabold text-center leading-tight" :class="brand.color">
                  {{ brand.name }}
                </span>
              </div>
              <span class="text-xs font-medium text-[#0F1111] dark:text-slate-200">{{ brand.name }}</span>
            </button>
          </div>
        </section>

        <!-- Wide Hero Banner with REAL corgi & cat studio photo -->
        <section class="relative rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 shadow-sm min-h-[210px] sm:min-h-[250px] flex items-center">
          <img
            src="/images/pets/banner.jpg"
            alt="Evcil hayvanlar için uygun beslenme"
            class="absolute inset-0 w-full h-full object-cover object-right"
          >
          <div class="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent" />
          <div class="relative z-10 p-6 sm:p-10 max-w-xl space-y-2.5">
            <span class="inline-block rounded bg-[#003da5] text-white px-2.5 py-0.5 text-[11px] font-bold">
              Öne Çıkan Kampanya
            </span>
            <p class="text-xs sm:text-sm font-bold tracking-wide text-[#003da5] uppercase">Her Yaşa, Her İhtiyaca</p>
            <h2 class="text-2xl sm:text-4xl font-extrabold text-[#003da5] leading-tight">
              UYGUN BESLENME
            </h2>
            <p class="text-xs sm:text-sm text-[#1e293b]">
              Kedinizin ve köpeğinizin farklı yaşam evrelerine ve ihtiyaçlarına uygun beslenme seçeneklerini keşfedin.
            </p>
            <NuxtLink to="/deals" class="inline-block pt-1">
              <span class="inline-flex items-center justify-center rounded-full bg-white text-[#c8102e] border-2 border-[#c8102e] px-5 py-1.5 text-xs sm:text-sm font-extrabold hover:bg-[#c8102e] hover:text-white transition-colors shadow-sm">
                KEŞFET
              </span>
            </NuxtLink>
          </div>
        </section>

        <!-- Öne çıkan kategoriler (REAL circular studio photos matching official screenshot) -->
        <section>
          <h2 class="text-lg font-bold text-[#0F1111] dark:text-white mb-4">Öne çıkan kategoriler</h2>
          <div class="grid grid-cols-3 sm:grid-cols-6 gap-4 max-w-[960px]">
            <button
              v-for="cat in featuredCategories"
              :key="cat.label"
              type="button"
              class="flex flex-col items-center gap-2 group"
              @click="selectedSub = cat.label"
            >
              <div class="h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-[#F7F8F8] border border-gray-100 flex items-center justify-center overflow-hidden shadow-sm tile-zoom p-2">
                <img :src="cat.image" :alt="cat.label" loading="lazy" class="h-full w-full object-contain rounded-full">
              </div>
              <span class="text-xs font-medium text-[#0F1111] dark:text-slate-200 group-hover:text-[#C7511F] transition-colors">
                {{ cat.label }}
              </span>
            </button>
          </div>
        </section>

        <!-- Ürün Listesi -->
        <section class="pt-2">
          <h2 class="text-lg font-bold text-[#0F1111] dark:text-white mb-4">Öne Çıkan Ürünler</h2>
          <OrganismsProductGrid :products="filteredProducts" :loading="loading" />
        </section>
      </div>
    </div>
  </div>
</template>
