<script setup lang="ts">
import type { Product } from '~/types'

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
const catTrack = ref<HTMLElement | null>(null)
const dealsTrack = ref<HTMLElement | null>(null)

const topDealPair = computed<Product[]>(() => {
  const source = deals.value.length >= 2 ? deals.value : bestsellers.value
  return source.slice(0, 2)
})

const continuePair = computed<Product[]>(() => {
  const source = bestsellers.value.length >= 2 ? bestsellers.value : deals.value
  return source.slice(0, 2)
})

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

function getProductImage(product: Product): string {
  if (Array.isArray(product.images) && product.images.length > 0 && product.images[0]) {
    return product.images[0]
  }
  return `/images/products/${product.category || 'elektronik'}.jpg`
}

function getProductLink(product: Product): string {
  return `/product/${product.id}`
}

function formatPrice(value: number): string {
  return value.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }) + ' TL'
}

function getDiscountPercent(product: Product): number {
  if (!product.oldPrice || product.oldPrice <= product.price) return 12
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
}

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
  <div class="home-shell w-full min-h-screen">
    <div class="max-w-[1460px] mx-auto px-3 sm:px-4 py-3 space-y-4">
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

      <!-- 1. TOP PROMO CAROUSEL (5 Cards + Peeking 6th Card) -->
      <section class="hero-carousel-wrap" aria-label="Öne çıkan kampanyalar">
        <div ref="heroTrack" class="hero-track no-scrollbar">
          <!-- Card 1: Oyun başlasın! -->
          <NuxtLink to="/video-oyunu" class="hero-card hero-card-gaming card-lift">
            <img
              src="/images/home/gaming-store.jpg"
              alt="Oyun başlasın! Gaming Store"
              class="hero-card-img"
            >
            <div class="hero-card-fade hero-fade-blue" />
            <div class="hero-card-content">
              <h2 class="hero-title">Oyun başlasın!</h2>
              <div class="hero-badges">
                <span class="hero-pill">Taksitli alışveriş</span>
                <span class="hero-pill">Hızlı teslimat</span>
              </div>
              <p class="hero-gaming-wordmark">GAMING STORE</p>
            </div>
          </NuxtLink>

          <!-- Card 2: Yeni yıl hediye rehberi -->
          <NuxtLink to="/deals" class="hero-card hero-card-gifts card-lift">
            <img
              src="/images/home/new-year-gifts.jpg"
              alt="Yeni yıl hediye rehberi"
              class="hero-card-img"
            >
            <div class="hero-card-fade hero-fade-red" />
            <div class="hero-card-content">
              <h2 class="hero-title">Yeni yıl<br>hediye rehberi</h2>
              <p class="hero-subtitle">Sevdiklerin yeni yıla gülümseyerek başlasın</p>
            </div>
          </NuxtLink>

          <!-- Card 3: Yılın ilk sürprizi -->
          <NuxtLink to="/category/oyuncak" class="hero-card hero-card-orange card-lift">
            <img
              src="/images/home/board-game.jpg"
              alt="Yılın ilk sürprizi"
              class="hero-card-img"
            >
            <div class="hero-card-fade hero-fade-orange" />
            <div class="hero-card-content hero-card-between">
              <div>
                <h2 class="hero-title">Yılın ilk sürprizi</h2>
                <p class="hero-subtitle">Alexa'ya sor, sevdiklerini mutlu edecek hediyeyi bul</p>
                <div class="hero-speech">
                  Ailece oynanabilecek kutu oyunlarını öner
                </div>
              </div>
              <span class="hero-replay" aria-hidden="true">↻</span>
            </div>
          </NuxtLink>

          <!-- Card 4: Tek üyelik, birden fazla ayrıcalık (Prime) -->
          <NuxtLink to="/prime" class="hero-card hero-card-prime card-lift">
            <div>
              <h2 class="hero-title">Tek üyelik, birden fazla ayrıcalık</h2>
              <p class="hero-subtitle">Üstelik ilk defa Prime'lı olacaklara ilk 30 gün ücretsiz</p>
              <span class="prime-cta">Prime'a katıl</span>
            </div>

            <div class="prime-grid">
              <div class="prime-item">
                <div class="prime-circle prime-c1">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
                    <path d="M3 8l9 5 9-5M12 13v8" />
                  </svg>
                </div>
                <span class="prime-label">Bedava aynı &amp; ertesi gün kargo</span>
              </div>

              <div class="prime-item">
                <div class="prime-circle prime-c2">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                    <path d="M3 6h18M16 10a4 4 0 01-8 0" />
                  </svg>
                </div>
                <span class="prime-label">Market alışverişlerinde %10 indirim</span>
              </div>

              <div class="prime-item">
                <div class="prime-circle prime-c3">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
                    <circle cx="7" cy="7" r="1.5" fill="currentColor" />
                  </svg>
                </div>
                <span class="prime-label">Prime'a özel fırsatlara erken erişim</span>
              </div>

              <div class="prime-item">
                <div class="prime-circle prime-c4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <rect x="2" y="4" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 18v3" />
                  </svg>
                </div>
                <span class="prime-label">Popüler diziler ve filmler</span>
              </div>

              <span class="prime-plus prime-plus-top" aria-hidden="true">+</span>
              <span class="prime-plus prime-plus-bot" aria-hidden="true">+</span>
            </div>
          </NuxtLink>

          <!-- Card 5: Sihirli dünyanın hayranlarına özel ürünler -->
          <NuxtLink to="/category/kitap" class="hero-card hero-card-magic card-lift">
            <img
              src="/images/home/magic-world.jpg"
              alt="Sihirli dünyanın hayranlarına özel ürünler"
              class="hero-card-img"
            >
            <div class="hero-card-fade hero-fade-purple" />
            <div class="hero-card-content">
              <p class="hero-kicker">Mektubun geldi mi?</p>
              <h2 class="hero-title">Sihirli dünyanın hayranlarına özel ürünler</h2>
            </div>
          </NuxtLink>

          <!-- Card 6: Peeking Right Card -->
          <NuxtLink to="/bestsellers" class="hero-card hero-card-peek card-lift">
            <div>
              <h2 class="hero-title">Bu yılın<br>yıldızları</h2>
              <p class="hero-subtitle">Her kategoride en sevilen ürünleri keşfet</p>
            </div>
            <div class="peek-cta">Tümünü Gör →</div>
          </NuxtLink>
        </div>

        <button
          type="button"
          aria-label="Önceki kampanyalar"
          class="hero-arrow hero-arrow-left"
          @click="scrollRow(heroTrack, -280)"
        >
          <AtomsBaseIcon name="chevron-left" :size="20" />
        </button>
        <button
          type="button"
          aria-label="Sonraki kampanyalar"
          class="hero-arrow hero-arrow-right"
          @click="scrollRow(heroTrack, 280)"
        >
          <AtomsBaseIcon name="chevron-right" :size="20" />
        </button>
      </section>

      <!-- 2. FOUR-COLUMN WHITE FEATURE GRID -->
      <section class="feature-grid">
        <!-- Col 1: Senin için fırsatlar -->
        <div class="feature-card">
          <NuxtLink to="/deals" class="feature-head">
            <span>Senin için fırsatlar</span>
            <AtomsBaseIcon name="chevron-right" :size="18" />
          </NuxtLink>
          <div class="feature-pair">
            <NuxtLink
              v-for="(item, idx) in topDealPair"
              :key="item.id"
              :to="getProductLink(item)"
              class="feature-item"
            >
              <div class="feature-img-box feature-beige">
                <img
                  :src="getProductImage(item)"
                  :alt="item.title"
                  class="feature-img"
                >
              </div>
              <div class="feature-badges">
                <span v-if="idx === 1" class="deal-pill">-%{{ getDiscountPercent(item) }}</span>
                <span :class="idx === 0 ? 'deal-pill' : 'deal-text'">Fırsat</span>
              </div>
            </NuxtLink>
          </div>
        </div>

        <!-- Col 2: Alışverişe devam et -->
        <div class="feature-card">
          <NuxtLink to="/bestsellers" class="feature-head">
            <span>Alışverişe devam et</span>
            <AtomsBaseIcon name="chevron-right" :size="18" />
          </NuxtLink>
          <div class="feature-pair">
            <NuxtLink
              v-for="item in continuePair"
              :key="item.id"
              :to="getProductLink(item)"
              class="feature-item"
            >
              <div class="feature-img-box feature-light">
                <img
                  :src="getProductImage(item)"
                  :alt="item.title"
                  class="feature-img"
                >
              </div>
              <p class="feature-prod-title">{{ item.title }}</p>
              <p class="feature-prod-price">{{ formatPrice(item.price) }}</p>
            </NuxtLink>
          </div>
        </div>

        <!-- Col 3: Sepetine bir çocuğun hayalini ekle (Make-A-Wish) -->
        <NuxtLink to="/deals" class="wish-card card-lift">
          <img
            src="/images/home/make-a-wish.jpg"
            alt="Sepetine bir çocuğun hayalini ekle"
            class="hero-card-img"
          >
          <div class="wish-overlay">
            <h3 class="wish-title">Sepetine bir çocuğun hayalini ekle</h3>
            <p class="wish-brand">Make-A-Wish <span>Türkiye</span></p>
          </div>
        </NuxtLink>

        <!-- Col 4: Alexa ile alışveriş başlasın -->
        <div class="feature-card">
          <NuxtLink to="/essentials" class="feature-head">
            <span>Alexa ile alışveriş başlasın</span>
            <AtomsBaseIcon name="chevron-right" :size="18" />
          </NuxtLink>
          <div class="feature-pair">
            <NuxtLink to="/bestsellers" class="feature-item">
              <div class="alexa-tile">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M16 14l12-6 12 6v14l-12 6-12-6V14z" />
                  <path d="M16 14l12 6 12-6M28 20v14" />
                  <path d="M8 18h5M6 24h7M9 30h4" />
                </svg>
              </div>
              <span class="alexa-label">Öneriler al</span>
            </NuxtLink>

            <NuxtLink to="/deals" class="feature-item">
              <div class="alexa-tile">
                <svg
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 14c2 10 8 15 13 8s8 2 14 10" />
                  <path d="M31 33h9v-9" />
                </svg>
              </div>
              <span class="alexa-label">Keşfet</span>
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- 3. Kategorilerde Fırsatlar (Circular Bubbles Carousel) -->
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
            class="cat-arrow cat-arrow-left"
            @click="scrollRow(catTrack, -320)"
          >
            <AtomsBaseIcon name="chevron-left" :size="18" />
          </button>
          <button
            type="button"
            aria-label="Sonraki kategoriler"
            class="cat-arrow cat-arrow-right"
            @click="scrollRow(catTrack, 320)"
          >
            <AtomsBaseIcon name="chevron-right" :size="18" />
          </button>
        </div>
      </section>

      <!-- 4. Günün Fırsatları Horizontal Carousel -->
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
            <OrganismsProductCard :product="item" />
          </div>
        </div>
      </section>

      <!-- 5. Çok Satanlar Full-Width Grid -->
      <section class="rounded-xl bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg sm:text-xl font-extrabold">Çok Satanlar</h2>
          <NuxtLink to="/bestsellers" class="text-xs font-semibold amazon-link">Tüm listeyi gör</NuxtLink>
        </div>
        <OrganismsProductGrid :products="bestsellers" :loading="loading" />
      </section>

      <!-- 6. Kampanya Şeritleri -->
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
  </div>
</template>

<style scoped>
.home-shell {
  background-color: #e3e6e6;
}
:global(.dark) .home-shell {
  background-color: #020617;
}

/* ---- TOP PROMO CAROUSEL ---- */
.hero-carousel-wrap {
  position: relative;
}
.hero-track {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 4px;
}
.hero-card {
  position: relative;
  flex: 0 0 262px;
  width: 262px;
  height: 392px;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}
@media (max-width: 640px) {
  .hero-card {
    flex: 0 0 228px;
    width: 228px;
    height: 348px;
  }
}
.hero-card-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero-card-fade {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 190px;
  pointer-events: none;
}
.hero-fade-blue {
  background: linear-gradient(180deg, rgba(11, 108, 212, 0.96) 0%, rgba(24, 128, 232, 0.65) 58%, transparent 100%);
}
.hero-fade-red {
  background: linear-gradient(180deg, rgba(127, 10, 29, 0.96) 0%, rgba(155, 13, 36, 0.68) 58%, transparent 100%);
}
.hero-fade-orange {
  background: linear-gradient(180deg, rgba(194, 65, 12, 0.96) 0%, rgba(234, 88, 12, 0.72) 60%, transparent 100%);
}
.hero-fade-purple {
  background: linear-gradient(180deg, rgba(46, 16, 101, 0.96) 0%, rgba(59, 7, 100, 0.62) 62%, transparent 100%);
}
.hero-card-content {
  position: relative;
  z-index: 2;
  padding: 16px;
}
.hero-card-between {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.hero-title {
  color: #ffffff;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.01em;
}
.hero-kicker {
  color: rgba(255, 255, 255, 0.9);
  font-size: 11.5px;
  font-weight: 600;
  margin-bottom: 4px;
}
.hero-subtitle {
  color: rgba(255, 255, 255, 0.95);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.3;
  margin-top: 6px;
}
.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 10px;
}
.hero-pill {
  background: #ffffff;
  color: #0f1111;
  font-size: 10px;
  font-weight: 700;
  border-radius: 9999px;
  padding: 2px 8px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
}
.hero-gaming-wordmark {
  margin-top: 10px;
  font-size: 20px;
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 0.03em;
  line-height: 1;
  text-shadow: 0 2px 0 #0f172a, 2px 0 0 #0f172a, -1px -1px 0 #0f172a;
}
.hero-speech {
  margin-top: 14px;
  margin-left: 18px;
  background: rgba(255, 255, 255, 0.96);
  color: #0f1111;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.3;
  padding: 8px 11px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.16);
}
.hero-replay {
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  background: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}

/* Specific card base colors */
.hero-card-gaming { background-color: #1d7ce0; }
.hero-card-gifts { background-color: #9b0d24; }
.hero-card-orange { background-color: #ea580c; }
.hero-card-magic { background-color: #2b1055; }

/* Prime Blue Card */
.hero-card-prime {
  background: linear-gradient(180deg, #0b68f5 0%, #0073f0 55%, #0057d9 100%);
  padding: 16px;
  justify-content: space-between;
  color: #ffffff;
}
.prime-cta {
  display: inline-block;
  margin-top: 10px;
  background: #ffd814;
  color: #0f1111;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 14px;
  border-radius: 9999px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
}
.prime-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 8px;
  margin-top: 10px;
}
.prime-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.prime-circle {
  width: 60px;
  height: 60px;
  border-radius: 9999px;
  border: 2px solid rgba(255, 255, 255, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}
.prime-circle svg {
  width: 28px;
  height: 28px;
}
.prime-c1 { background: rgba(6, 182, 212, 0.35); }
.prime-c2 { background: rgba(34, 197, 94, 0.32); }
.prime-c3 { background: rgba(56, 189, 248, 0.35); }
.prime-c4 { background: rgba(129, 140, 248, 0.35); }
.prime-label {
  margin-top: 4px;
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1.2;
  color: rgba(255, 255, 255, 0.96);
}
.prime-plus {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  color: #ffffff;
  font-weight: 900;
  font-size: 14px;
  pointer-events: none;
}
.prime-plus-top { top: 22px; }
.prime-plus-bot { bottom: 44px; }

/* Card 6 Peeking */
.hero-card-peek {
  background: linear-gradient(180deg, #1e3a8a 0%, #1d4ed8 55%, #0f172a 100%);
  padding: 16px;
  justify-content: space-between;
  color: #ffffff;
}
.peek-cta {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 8px;
  padding: 10px;
  text-align: center;
  font-size: 12px;
  font-weight: 700;
}

/* Carousel arrows */
.hero-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  width: 36px;
  height: 46px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.94);
  color: #0f1111;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 0.2s ease, background 0.2s ease;
}
.hero-arrow:hover {
  background: #ffffff;
}
.hero-arrow-left {
  left: 6px;
  opacity: 0;
  pointer-events: none;
}
.hero-carousel-wrap:hover .hero-arrow-left {
  opacity: 1;
  pointer-events: auto;
}
.hero-arrow-right {
  right: 6px;
  opacity: 1;
}

/* ---- 4-COLUMN BOTTOM FEATURE GRID ---- */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  align-items: stretch;
}
@media (max-width: 1024px) {
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
.feature-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
:global(.dark) .feature-card {
  background: #0f172a;
}
.feature-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 16.5px;
  font-weight: 800;
  color: #0f1111;
  margin-bottom: 12px;
  text-decoration: none;
}
:global(.dark) .feature-head {
  color: #f1f5f9;
}
.feature-head:hover {
  color: #c7511f;
}
.feature-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  flex: 1;
}
.feature-item {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  min-width: 0;
}
.feature-img-box {
  aspect-ratio: 1 / 1;
  border-radius: 8px;
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.feature-beige {
  background: #f3ede2;
}
.feature-light {
  background: #f7f7f7;
}
.feature-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.2s ease;
}
.feature-item:hover .feature-img {
  transform: scale(1.05);
}
.feature-badges {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  flex-wrap: wrap;
}
.deal-pill {
  background: #cc0c39;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
}
.deal-text {
  color: #cc0c39;
  font-size: 10px;
  font-weight: 700;
}
.feature-prod-title {
  margin-top: 6px;
  font-size: 11px;
  font-weight: 500;
  color: #0f1111;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
:global(.dark) .feature-prod-title {
  color: #e2e8f0;
}
.feature-prod-price {
  margin-top: 2px;
  font-size: 12.5px;
  font-weight: 800;
  color: #0f1111;
}
:global(.dark) .feature-prod-price {
  color: #f8fafc;
}

/* Make-A-Wish card */
.wish-card {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background-color: #0073e6;
  min-height: 248px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  text-decoration: none;
}
.wish-overlay {
  position: relative;
  z-index: 2;
  padding: 16px;
  color: #ffffff;
}
.wish-title {
  font-size: 20px;
  font-weight: 800;
  line-height: 1.15;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.wish-brand {
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.96);
}
.wish-brand span {
  font-size: 10px;
  font-weight: 500;
  opacity: 0.88;
}

/* Alexa neon tiles */
.alexa-tile {
  aspect-ratio: 1 / 1;
  border-radius: 12px;
  background: linear-gradient(135deg, #02122c 0%, #062863 55%, #0a4aa6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  color: #ffffff;
  box-shadow: inset 0 0 18px rgba(56, 189, 248, 0.2);
}
.alexa-tile svg {
  width: 62px;
  height: 62px;
  filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.9));
  transition: transform 0.2s ease;
}
.feature-item:hover .alexa-tile svg {
  transform: scale(1.06);
}
.alexa-label {
  margin-top: 6px;
  font-size: 11.5px;
  font-weight: 600;
  color: #0f1111;
}
:global(.dark) .alexa-label {
  color: #e2e8f0;
}

/* Category bubbles arrows */
.cat-arrow {
  position: absolute;
  top: 34%;
  z-index: 10;
  width: 34px;
  height: 38px;
  border-radius: 9999px;
  background: #ffffff;
  color: #0f1111;
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.cat-arrow-left { left: -6px; opacity: 0; pointer-events: none; }
.group:hover .cat-arrow-left { opacity: 1; pointer-events: auto; }
.cat-arrow-right { right: -6px; }
</style>
