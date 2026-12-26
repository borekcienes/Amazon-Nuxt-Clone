<script setup lang="ts">
const {
  categories,
  deals,
  bestsellers,
  campaigns,
  apiError,
  fetchCategories,
  fetchDeals,
  fetchBestsellers,
  fetchCampaigns
} = useProducts()

const loading = ref(true)
const heroTrack = ref<HTMLElement | null>(null)
const miniTrack = ref<HTMLElement | null>(null)
const catTrack = ref<HTMLElement | null>(null)
const dealsTrack = ref<HTMLElement | null>(null)

const heroCards = [
  {
    title: 'Moda ürünleri',
    badge: 'Yılın Son Fırsatları',
    subtitle: 'Peşin fiyatına 9 taksit fırsatı*',
    bg: 'from-[#065f46] to-[#047857]',
    to: '/category/moda',
    accent: 'bg-[#be123c]',
    chips: ['Spor Ayakkabı', 'Çanta', 'Saat', 'Tişört'],
    image: '/images/products/moda.jpg'
  },
  {
    title: "1500 TL'ye 350 TL indirim",
    badge: "750 TL'ye 150 TL",
    subtitle: 'Ev ve yaşam ihtiyaçlarında dev paketler',
    bg: 'from-[#0f5132] to-[#198754]',
    to: '/category/ev-yasam',
    accent: 'bg-[#CC0C39]',
    chips: ['Kağıt Ürünleri', 'Temizlik', 'Bebek Bakım'],
    image: '/images/products/ev-yasam.jpg'
  },
  {
    title: 'Tek üyelik, birden fazla ayrıcalık',
    badge: 'amazon prime',
    subtitle: 'Bedava aynı ve ertesi gün kargo, Prime Video ve özel fırsatlar',
    bg: 'from-[#0052cc] to-[#0073e6]',
    to: '/prime',
    accent: 'bg-[#00A8E1]',
    chips: ['Hızlı Kargo', 'Erken Erişim', 'Dizi & Film'],
    image: '/images/products/telefon.jpg'
  },
  {
    title: 'Spor ve Outdoor',
    badge: 'Enerjini yükseltecek fırsatlar',
    subtitle: 'Sezon sonu ekipmanlarda büyük indirim',
    bg: 'from-[#be123c] to-[#f43f5e]',
    to: '/category/spor',
    accent: 'bg-[#067D62]',
    chips: ['Kamp', 'Koşu', 'Fitness'],
    image: '/images/products/spor.jpg'
  },
  {
    title: 'Teknoloji Günleri',
    badge: 'Yılın Son Fırsatları',
    subtitle: 'Bilgisayar, kulaklık ve akıllı cihazlarda fırsatlar',
    bg: 'from-[#1e3a8a] to-[#2563eb]',
    to: '/category/elektronik',
    accent: 'bg-[#f59e0b] text-[#0F1111]',
    chips: ['Dizüstü', 'Monitör', 'Kulaklık'],
    image: '/images/products/bilgisayar.jpg'
  }
]

const miniTiles = [
  { label: 'Senin için fırsatlar', tag: 'Hızlı satan fırsat', to: '/deals', bg: 'bg-white dark:bg-slate-900', text: 'text-[#0F1111] dark:text-slate-100', badge: 'bg-[#CC0C39] text-white' },
  { label: 'Bakım fırsatları', tag: 'Kozmetik', to: '/premium-beauty', bg: 'bg-gradient-to-br from-[#6b0f1a] to-[#9b1d2e]', text: 'text-white', badge: 'bg-white/20 text-white' },
  { label: 'Haftanın seçimi', tag: "-%35'e varan", to: '/bestsellers', bg: 'bg-gradient-to-br from-[#d90429] to-[#ef233c]', text: 'text-white', badge: 'bg-white text-[#d90429]' },
  { label: 'Teknoloji günleri', tag: 'Elektronik', to: '/category/elektronik', bg: 'bg-gradient-to-br from-[#1d4ed8] to-[#3b82f6]', text: 'text-white', badge: 'bg-white/20 text-white' },
  { label: "Alexa'ya sor", tag: 'Fırsatları keşfet', to: '/essentials', bg: 'bg-gradient-to-br from-[#0f3d91] to-[#00A8E1]', text: 'text-white', badge: 'bg-white text-[#0f3d91]' },
  { label: 'Kitap köşesi', tag: 'Çok satanlar', to: '/category/kitap', bg: 'bg-gradient-to-br from-[#7c2d12] to-[#c2410c]', text: 'text-white', badge: 'bg-white/20 text-white' },
  { label: 'Günlük İhtiyaçlar', tag: 'Süpermarket', to: '/essentials', bg: 'bg-gradient-to-br from-[#115e59] to-[#0d9488]', text: 'text-white', badge: 'bg-white/20 text-white' }
]

const categoryBubbles = computed(() => {
  const palette = [
    'from-[#ff9a9e] to-[#fad0c4]',
    'from-[#a18cd1] to-[#fbc2eb]',
    'from-[#84fab0] to-[#8fd3f4]',
    'from-[#fccb90] to-[#d57eeb]',
    'from-[#e0c3fc] to-[#8ec5fc]',
    'from-[#f6d365] to-[#fda085]',
    'from-[#ffecd2] to-[#fcb69f]',
    'from-[#a1c4fd] to-[#c2e9fb]'
  ]
  return categories.value.map((c, idx) => ({
    ...c,
    gradient: palette[idx % palette.length]
  }))
})

function scrollRow(el: HTMLElement | null, delta: number): void {
  if (!el) return
  el.scrollBy({ left: delta, behavior: 'smooth' })
}

async function loadHome(): Promise<void> {
  loading.value = true
  await Promise.all([
    fetchCategories(),
    fetchDeals(12),
    fetchBestsellers(12),
    fetchCampaigns()
  ])
  loading.value = false
}

await loadHome()

useSeoMeta({
  title: 'Amazon.com.tr Klon: Elektronik, Bilgisayar, Kitap, Moda, Ev ve Yaşam',
  description: 'Yılın Son Fırsatları, Çok Satanlar, Prime ayrıcalıkları ve 106+ sentetik örnek ürünle Amazon.com.tr e-ticaret klonu.',
  ogTitle: 'Amazon.com.tr Klon: Elektronik, Bilgisayar, Kitap, Moda, Ev ve Yaşam',
  ogDescription: 'Yılın Son Fırsatları, Çok Satanlar, Prime ayrıcalıkları ve 106+ sentetik örnek ürünle Amazon.com.tr e-ticaret klonu.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-[1460px] mx-auto px-3 sm:px-4 py-3 space-y-5">
    <!-- API offline notice -->
    <div
      v-if="apiError"
      class="rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-950/50 dark:border-amber-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
      role="alert"
    >
      <div>
        <p class="font-bold text-amber-900 dark:text-amber-200">Yerel API bağlantısı bekleniyor</p>
        <p class="text-xs text-amber-800 dark:text-amber-300 mt-0.5">{{ apiError }}</p>
      </div>
      <AtomsBaseButton variant="outline" size="sm" @click="loadHome">Tekrar Dene</AtomsBaseButton>
    </div>

    <!-- Full-Width Hero Mosaic (Live Amazon.com.tr Layout) -->
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
      <!-- Left Tall Featured Orange Hero Card -->
      <NuxtLink
        to="/deals"
        class="lg:col-span-3 rounded-xl bg-gradient-to-b from-[#ff6a00] via-[#f95721] to-[#ee4d2d] text-white p-6 flex flex-col justify-between min-h-[380px] lg:min-h-[430px] shadow-md card-lift overflow-hidden relative"
      >
        <div class="relative z-10">
          <p class="text-sm font-medium opacity-95">Her gün yeni fırsatlar</p>
          <h1 class="text-3xl xl:text-4xl font-extrabold leading-tight mt-1 tracking-tight">
            Gerçek indirimlerle listeni tamamla!
          </h1>
          <div class="mt-4 flex items-center flex-wrap gap-2">
            <span class="rounded-full bg-[#db2777] px-3 py-1 text-xs font-extrabold shadow">Yılın Son Fırsatları</span>
            <span class="text-xs font-bold">14–25 Aralık</span>
          </div>
          <div class="mt-4 inline-block rounded-lg bg-white text-[#db2777] px-3.5 py-2 text-xs font-extrabold shadow-md">
            Peşin fiyatına <span class="text-2xl align-middle leading-none">9</span> taksit fırsatı*
          </div>
        </div>
        <div class="mt-6 flex items-end justify-between relative z-10">
          <span class="text-xs font-semibold underline underline-offset-2">Tüm fırsatları incele →</span>
          <div class="flex gap-1.5 items-end" aria-hidden="true">
            <span class="h-12 w-10 rounded-md bg-emerald-600/95 shadow-lg border border-white/20" />
            <span class="h-16 w-11 rounded-md bg-pink-500/95 shadow-lg border border-white/20" />
            <span class="h-10 w-10 rounded-md bg-amber-300/95 shadow-lg border border-white/20" />
          </div>
        </div>
      </NuxtLink>

      <!-- Right Side: Full-Width Scrollable 5-Card Promo Strip + Smooth Mini Tiles Strip -->
      <div class="lg:col-span-9 flex flex-col gap-3 min-w-0">
        <!-- Upper Promo Carousel -->
        <div class="relative group flex-1 min-w-0">
          <div
            ref="heroTrack"
            class="carousel-track flex gap-3 overflow-x-auto no-scrollbar h-full"
          >
            <NuxtLink
              v-for="card in heroCards"
              :key="card.title"
              :to="card.to"
              class="shrink-0 w-[260px] sm:w-[270px] xl:w-[calc(25%-9px)] min-w-[240px] rounded-xl bg-gradient-to-br text-white p-4 flex flex-col justify-between min-h-[250px] lg:min-h-[275px] shadow-md card-lift"
              :class="card.bg"
            >
              <div>
                <span class="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold mb-2 shadow-sm" :class="card.accent">
                  {{ card.badge }}
                </span>
                <h2 class="text-xl font-extrabold leading-snug">{{ card.title }}</h2>
                <p class="text-xs opacity-90 mt-1.5 leading-relaxed">{{ card.subtitle }}</p>
              </div>
              <div class="mt-3 flex items-center justify-center rounded-lg bg-white p-2 shadow-inner">
                <img :src="card.image" :alt="card.title" class="h-24 w-24 object-contain tile-zoom">
              </div>
              <div class="grid grid-cols-2 gap-1.5 mt-2.5">
                <span
                  v-for="chip in card.chips"
                  :key="chip"
                  class="rounded-md bg-white/15 backdrop-blur-sm border border-white/20 px-2 py-1.5 text-[11px] font-semibold text-center truncate"
                >
                  {{ chip }}
                </span>
              </div>
            </NuxtLink>
          </div>
          <button
            type="button"
            aria-label="Önceki kampanyalar"
            class="hidden sm:flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 h-11 w-9 rounded-md bg-white/90 text-[#0F1111] shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"
            @click="scrollRow(heroTrack, -320)"
          >
            <AtomsBaseIcon name="chevron-left" :size="20" />
          </button>
          <button
            type="button"
            aria-label="Sonraki kampanyalar"
            class="hidden sm:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 h-11 w-9 rounded-md bg-white/90 text-[#0F1111] shadow-lg hover:bg-white transition-all opacity-80 group-hover:opacity-100"
            @click="scrollRow(heroTrack, 320)"
          >
            <AtomsBaseIcon name="chevron-right" :size="20" />
          </button>
        </div>

        <!-- Lower Mini Promo Tiles Carousel -->
        <div class="relative group min-w-0">
          <div
            ref="miniTrack"
            class="carousel-track flex gap-3 overflow-x-auto no-scrollbar"
          >
            <NuxtLink
              v-for="tile in miniTiles"
              :key="tile.label"
              :to="tile.to"
              class="shrink-0 w-[160px] sm:w-[175px] xl:w-[calc(16.666%-10px)] min-w-[155px] rounded-xl p-3.5 flex flex-col justify-between min-h-[135px] shadow-sm border border-gray-200/70 dark:border-slate-800 card-lift"
              :class="[tile.bg, tile.text]"
            >
              <span class="text-sm font-extrabold leading-tight">{{ tile.label }}</span>
              <span class="inline-block self-start rounded px-2 py-0.5 text-[10px] font-bold mt-2" :class="tile.badge">
                {{ tile.tag }}
              </span>
            </NuxtLink>
          </div>
          <button
            type="button"
            aria-label="Sonraki küçük kartlar"
            class="hidden sm:flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 h-10 w-8 rounded-md bg-white/90 text-[#0F1111] shadow-md hover:bg-white transition-all opacity-80 group-hover:opacity-100"
            @click="scrollRow(miniTrack, 280)"
          >
            <AtomsBaseIcon name="chevron-right" :size="18" />
          </button>
        </div>
      </div>
    </section>

    <!-- Kategorilerde Fırsatlar (Circular Bubbles Carousel — Exact Screenshot Row) -->
    <section class="rounded-xl bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm relative group">
      <div class="flex items-center justify-between mb-4">
        <NuxtLink to="/deals" class="inline-flex items-center gap-1 text-lg sm:text-xl font-extrabold text-[#0F1111] dark:text-slate-100 hover:text-[#C7511F] transition-colors">
          <span>Kategorilerde fırsatlar</span>
          <AtomsBaseIcon name="chevron-right" :size="20" />
        </NuxtLink>
        <NuxtLink to="/bestsellers" class="text-xs font-semibold amazon-link">Tümünü keşfet</NuxtLink>
      </div>
      <div class="relative">
        <div ref="catTrack" class="carousel-track flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar pb-2">
          <NuxtLink
            v-for="cat in categoryBubbles"
            :key="cat.slug"
            :to="`/category/${cat.slug}`"
            class="shrink-0 w-[108px] sm:w-[122px] flex flex-col items-center text-center group/cat"
          >
            <div
              class="h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-gradient-to-br p-2 flex items-center justify-center shadow-sm border border-black/5 tile-zoom overflow-hidden"
              :class="cat.gradient"
            >
              <img
                :src="`/images/products/${cat.slug}.jpg`"
                :alt="cat.name"
                loading="lazy"
                class="h-full w-full object-contain rounded-full bg-white p-1"
              >
            </div>
            <span class="mt-2 text-xs font-bold text-[#0F1111] dark:text-slate-100 group-hover/cat:text-[#C7511F] transition-colors line-clamp-2">
              {{ cat.name }}
            </span>
          </NuxtLink>
        </div>
        <button
          type="button"
          aria-label="Önceki kategoriler"
          class="hidden sm:flex items-center justify-center absolute -left-2 top-1/3 h-10 w-9 rounded-full bg-white text-[#0F1111] shadow-lg border border-gray-200 hover:bg-gray-50 transition-all opacity-0 group-hover:opacity-100"
          @click="scrollRow(catTrack, -320)"
        >
          <AtomsBaseIcon name="chevron-left" :size="18" />
        </button>
        <button
          type="button"
          aria-label="Sonraki kategoriler"
          class="hidden sm:flex items-center justify-center absolute -right-2 top-1/3 h-10 w-9 rounded-full bg-white text-[#0F1111] shadow-lg border border-gray-200 hover:bg-gray-50 transition-all opacity-80 group-hover:opacity-100"
          @click="scrollRow(catTrack, 320)"
        >
          <AtomsBaseIcon name="chevron-right" :size="18" />
        </button>
      </div>
    </section>

    <!-- Günün Fırsatları Horizontal Carousel -->
    <section class="rounded-xl bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm relative group">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-baseline gap-3">
          <h2 class="text-lg sm:text-xl font-extrabold">Günün Fırsatları</h2>
          <NuxtLink to="/deals" class="text-xs font-semibold amazon-link">Tüm fırsatları gör</NuxtLink>
        </div>
        <div class="hidden sm:flex gap-1.5">
          <button type="button" aria-label="Geri kaydır" class="h-8 w-8 rounded-full border border-gray-300 dark:border-slate-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors" @click="scrollRow(dealsTrack, -480)">
            <AtomsBaseIcon name="chevron-left" :size="16" />
          </button>
          <button type="button" aria-label="İleri kaydır" class="h-8 w-8 rounded-full border border-gray-300 dark:border-slate-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors" @click="scrollRow(dealsTrack, 480)">
            <AtomsBaseIcon name="chevron-right" :size="16" />
          </button>
        </div>
      </div>

      <div v-if="loading" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        <div v-for="i in 6" :key="i" class="h-64 rounded-lg bg-gray-200 dark:bg-slate-800 animate-pulse" />
      </div>
      <div v-else ref="dealsTrack" class="carousel-track flex gap-3 overflow-x-auto no-scrollbar pb-2">
        <div
          v-for="item in deals"
          :key="item.id"
          class="shrink-0 w-[210px] sm:w-[230px] card-lift rounded-lg"
        >
          <MoleculesProductCard :product="item" />
        </div>
      </div>
    </section>

    <!-- Çok Satanlar Full-Width Grid -->
    <section class="rounded-xl bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg sm:text-xl font-extrabold">Çok Satanlar</h2>
        <NuxtLink to="/bestsellers" class="text-xs font-semibold amazon-link">Tüm listeyi gör</NuxtLink>
      </div>
      <OrganismsProductGrid :products="bestsellers" :loading="loading" />
    </section>

    <!-- Kampanya Şeritleri -->
    <section v-if="campaigns.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
      <NuxtLink
        v-for="camp in campaigns"
        :key="camp.id"
        :to="camp.link || '/deals'"
        class="rounded-xl bg-gradient-to-br from-[#232F3E] to-[#37475A] text-white p-5 flex flex-col justify-between min-h-[140px] shadow-sm card-lift"
      >
        <div>
          <span class="inline-block rounded-full bg-[#FFD814] text-[#0F1111] px-2.5 py-0.5 text-[11px] font-extrabold mb-2">
            Kampanya
          </span>
          <h3 class="text-lg font-extrabold">{{ camp.title }}</h3>
          <p class="text-xs text-gray-200 mt-1">{{ camp.description }}</p>
        </div>
        <span class="text-xs text-[#00A8E1] font-bold mt-3">İncele →</span>
      </NuxtLink>
    </section>
  </div>
</template>
