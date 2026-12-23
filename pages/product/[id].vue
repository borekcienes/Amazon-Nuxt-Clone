<script setup lang="ts">
import type { Product, Review } from '~/types'
import { getDeliveryDateLabel, formatDateTR } from '~/utils/format'
import { useFavoritesStore } from '~/stores/favorites'
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'

const route = useRoute()
const productId = computed<string>(() => String(route.params.id || ''))
const { fetchProductById, fetchRelatedProducts } = useProducts()
const cart = useCart()
const fav = useFavoritesStore()
const auth = useAuthStore()
const ui = useUiStore()

const product = ref<Product | null>(null)
const related = ref<Product[]>([])
const activeImage = ref(0)
const quantity = ref(1)
const selectedVariants = reactive<Record<string, string>>({})

const reviews = ref<Review[]>([])
const newReviewTitle = ref('')
const newReviewComment = ref('')
const newReviewRating = ref(5)

const { errors: reviewErrors, validateAll: validateReview, clearErrors: clearReviewErrors } = useFormValidation({
  title: { required: true, minLength: 3, message: 'Başlık en az 3 karakter olmalı.' },
  comment: { required: true, minLength: 10, message: 'Yorum en az 10 karakter olmalı.' }
})

const isFav = computed<boolean>(() => (product.value ? fav.isFavorite(product.value.id) : false))

async function loadProduct(): Promise<void> {
  const data = await fetchProductById(productId.value)
  product.value = data
  activeImage.value = 0
  if (data?.variants) {
    for (const v of data.variants) {
      if (v.options[0]) selectedVariants[v.label] = v.options[0].name
    }
  }
  if (data) {
    related.value = await fetchRelatedProducts(data.id)
    if (import.meta.client) ui.addRecentlyViewed(data.id)
  }
  loadLocalReviews()
}

function loadLocalReviews(): void {
  if (!import.meta.client || !product.value) return
  const key = `amazon_tr_reviews_${product.value.id}`
  const raw = localStorage.getItem(key)
  if (raw) {
    try {
      reviews.value = JSON.parse(raw) as Review[]
      return
    } catch {
      // ignore
    }
  }
  reviews.value = [
    {
      id: `rev-${product.value.id}-1`,
      productId: product.value.id,
      userId: 'seed-1',
      userName: 'Ayşe K.',
      rating: 5,
      title: 'Beklentimin üzerinde kalite',
      comment: 'Kargo ertesi gün elime ulaştı, paketleme oldukça özenliydi. Fiyatına göre çok başarılı.',
      verifiedPurchase: true,
      helpfulCount: 14,
      createdAt: '2026-11-12T10:00:00.000Z'
    },
    {
      id: `rev-${product.value.id}-2`,
      productId: product.value.id,
      userId: 'seed-2',
      userName: 'Emre T.',
      rating: 4,
      title: 'Fiyat performans ürünü',
      comment: 'Günlük kullanım için gayet yeterli, kurulumu kolay. Tavsiye ederim.',
      verifiedPurchase: true,
      helpfulCount: 7,
      createdAt: '2026-10-28T15:30:00.000Z'
    }
  ]
}

function submitReview(): void {
  if (!product.value) return
  if (!validateReview({ title: newReviewTitle.value, comment: newReviewComment.value })) return

  const review: Review = {
    id: `rev-${Date.now()}`,
    productId: product.value.id,
    userId: auth.user?.uid ?? 'guest',
    userName: auth.user?.displayName ?? 'Misafir Kullanıcı',
    rating: newReviewRating.value,
    title: newReviewTitle.value.trim(),
    comment: newReviewComment.value.trim(),
    verifiedPurchase: Boolean(auth.user),
    helpfulCount: 0,
    createdAt: new Date().toISOString()
  }
  reviews.value.unshift(review)
  if (import.meta.client) {
    localStorage.setItem(`amazon_tr_reviews_${product.value.id}`, JSON.stringify(reviews.value))
  }
  newReviewTitle.value = ''
  newReviewComment.value = ''
  clearReviewErrors()
  ui.showToast('Değerlendirmeniz kaydedildi, teşekkür ederiz.', 'success')
}

function addToCartNow(goCheckout = false): void {
  if (!product.value) return
  cart.addToCart(product.value, quantity.value, { ...selectedVariants })
  if (goCheckout) {
    ui.isMiniCartOpen = false
    void navigateTo('/checkout')
  }
}

function toggleFav(): void {
  if (!product.value) return
  const added = fav.toggleFavorite(product.value.id, auth.user?.uid)
  ui.showToast(added ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.', 'info')
}

await loadProduct()

watch(productId, () => {
  void loadProduct()
})

useSeoMeta({
  title: () => `${product.value?.title || 'Ürün Detayı'} — Amazon.com.tr Klon`,
  description: () => product.value?.description || 'Ürün özellikleri, fiyat, varyantlar ve müşteri değerlendirmeleri.',
  ogTitle: () => `${product.value?.title || 'Ürün Detayı'} — Amazon.com.tr Klon`,
  ogDescription: () => product.value?.description || 'Ürün özellikleri, fiyat, varyantlar ve müşteri değerlendirmeleri.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-4">
    <div v-if="!product" class="py-12">
      <MoleculesEmptyState
        title="Ürün bulunamadı"
        description="Aradığınız ürün yayından kaldırılmış veya API bağlantısı kurulamamış olabilir."
        cta-label="Ana Sayfaya Dön"
        cta-to="/"
      />
    </div>

    <template v-else>
      <MoleculesBreadcrumb
        :items="[
          { label: 'Ana Sayfa', to: '/' },
          { label: product.categoryName, to: `/category/${product.category}` },
          { label: product.title }
        ]"
      />

      <div class="rounded-xl bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Gallery -->
        <div class="lg:col-span-5 flex flex-col gap-3">
          <div class="rounded-lg bg-[#F7F8F8] dark:bg-slate-800 p-6 flex items-center justify-center h-[360px]">
            <img :src="product.images[activeImage] || product.images[0]" :alt="product.title" class="max-h-full max-w-full object-contain">
          </div>
          <div v-if="product.images.length > 1" class="flex gap-2 overflow-x-auto">
            <button
              v-for="(img, idx) in product.images"
              :key="idx"
              type="button"
              class="h-16 w-16 shrink-0 rounded border-2 p-1 bg-gray-50 dark:bg-slate-800"
              :class="activeImage === idx ? 'border-[#FF9900]' : 'border-transparent'"
              @click="activeImage = idx"
            >
              <img :src="img" :alt="`${product.title} görsel ${idx + 1}`" class="h-full w-full object-contain">
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="lg:col-span-4 space-y-4">
          <div>
            <NuxtLink :to="`/brand/${product.brandSlug}`" class="text-xs font-semibold text-[#007185] dark:text-cyan-300 hover:underline">
              {{ product.brand }} Mağazasını Ziyaret Et
            </NuxtLink>
            <h1 class="text-xl sm:text-2xl font-bold mt-1 leading-snug">{{ product.title }}</h1>
            <div class="flex items-center gap-3 mt-2 flex-wrap">
              <AtomsBaseRating :rating="product.rating" :review-count="product.reviewCount" show-value size="md" />
              <AtomsBaseBadge v-if="product.isBestSeller" variant="bestseller">#{{ product.bestSellerRank || 1 }} Çok Satan</AtomsBaseBadge>
              <AtomsBaseBadge v-if="product.isChoice" variant="choice">Amazon'un Seçimi</AtomsBaseBadge>
            </div>
          </div>

          <AtomsBaseDivider />

          <MoleculesProductPrice
            :price="product.price"
            :original-price="product.originalPrice"
            :discount-percent="product.discountPercent"
            :installment-count="product.installmentCount"
            size="lg"
          />

          <!-- Variants -->
          <div v-if="product.variants && product.variants.length > 0" class="space-y-3">
            <div v-for="variant in product.variants" :key="variant.label">
              <p class="text-xs font-bold mb-1.5">
                {{ variant.label }}: <span class="font-normal">{{ selectedVariants[variant.label] }}</span>
              </p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="opt in variant.options"
                  :key="opt.name"
                  type="button"
                  class="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                  :class="
                    selectedVariants[variant.label] === opt.name
                      ? 'border-[#007185] bg-[#E7F4F5] dark:bg-cyan-950 font-bold'
                      : 'border-[#D5D9D9] dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800'
                  "
                  @click="selectedVariants[variant.label] = opt.name"
                >
                  {{ opt.name }}
                </button>
              </div>
            </div>
          </div>

          <AtomsBaseDivider />

          <div>
            <h2 class="text-sm font-bold mb-2">Bu ürün hakkında</h2>
            <ul class="list-disc pl-5 space-y-1 text-sm text-[#0F1111] dark:text-slate-200">
              <li v-for="feat in product.shortFeatures" :key="feat">{{ feat }}</li>
            </ul>
          </div>
        </div>

        <!-- Buy Box -->
        <aside class="lg:col-span-3 rounded-lg border border-[#D5D9D9] dark:border-slate-700 p-4 space-y-3 h-fit">
          <AtomsBasePrice :amount="product.price" size="lg" />
          <div v-if="product.isPrime" class="flex items-center gap-2 text-xs">
            <AtomsBaseBadge variant="prime">prime</AtomsBaseBadge>
            <span>Ücretsiz teslimat: <strong>{{ getDeliveryDateLabel(product.deliveryDays) }}</strong></span>
          </div>
          <p class="text-sm font-bold text-[#007600] dark:text-emerald-400">
            {{ product.inStock ? 'Stokta var' : 'Tükendi' }}
          </p>

          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold">Adet:</span>
            <MoleculesQuantitySelector v-model="quantity" />
          </div>

          <AtomsBaseButton variant="primary" full-width :disabled="!product.inStock" @click="addToCartNow(false)">
            Sepete Ekle
          </AtomsBaseButton>
          <AtomsBaseButton variant="secondary" full-width :disabled="!product.inStock" @click="addToCartNow(true)">
            Şimdi Al
          </AtomsBaseButton>
          <AtomsBaseButton variant="outline" full-width size="sm" @click="toggleFav">
            <AtomsBaseIcon name="heart" :size="15" :class="isFav ? 'text-[#CC0C39] fill-[#CC0C39]' : ''" />
            <span>{{ isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle' }}</span>
          </AtomsBaseButton>

          <AtomsBaseDivider />

          <div class="text-xs space-y-1 text-[#565959] dark:text-slate-400">
            <p>Satıcı: <strong class="text-[#0F1111] dark:text-slate-100">{{ product.seller }}</strong></p>
            <p>Gönderici: <strong class="text-[#0F1111] dark:text-slate-100">{{ product.shippedBy }}</strong></p>
            <p class="flex items-center gap-1 pt-1"><AtomsBaseIcon name="shield" :size="14" /> Güvenli işlem & 30 gün kolay iade</p>
          </div>
        </aside>
      </div>

      <!-- Technical Specs -->
      <section class="mt-6 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm">
        <h2 class="text-lg font-bold mb-3">Teknik Özellikler</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-sm border-collapse">
            <tbody>
              <tr v-for="(val, key) in product.specs" :key="key" class="border-b border-gray-200 dark:border-slate-700">
                <th class="text-left py-2.5 pr-4 w-1/3 bg-[#F7F8F8] dark:bg-slate-800 px-3 font-semibold">{{ key }}</th>
                <td class="py-2.5 px-3">{{ val }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Customer Reviews -->
      <section class="mt-6 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-4 space-y-3">
          <h2 class="text-lg font-bold">Müşteri Değerlendirmeleri</h2>
          <AtomsBaseRating :rating="product.rating" :review-count="product.reviewCount" show-value size="md" />
          <div class="space-y-1.5 pt-2">
            <MoleculesReviewSummaryBar :star="5" :percent="68" />
            <MoleculesReviewSummaryBar :star="4" :percent="21" />
            <MoleculesReviewSummaryBar :star="3" :percent="7" />
            <MoleculesReviewSummaryBar :star="2" :percent="3" />
            <MoleculesReviewSummaryBar :star="1" :percent="1" />
          </div>

          <AtomsBaseDivider class="my-3" />

          <form class="space-y-2" @submit.prevent="submitReview">
            <h3 class="text-sm font-bold">Bu ürünü değerlendirin</h3>
            <div class="flex gap-1">
              <button
                v-for="star in 5"
                :key="star"
                type="button"
                class="text-2xl"
                :class="star <= newReviewRating ? 'text-[#FFA41C]' : 'text-gray-300'"
                @click="newReviewRating = star"
              >★</button>
            </div>
            <MoleculesFormField id="rev-title" v-model="newReviewTitle" label="Başlık" required :error="reviewErrors.title" />
            <div>
              <AtomsBaseLabel for-id="rev-comment" required>Yorumunuz</AtomsBaseLabel>
              <AtomsBaseTextarea id="rev-comment" v-model="newReviewComment" :rows="3" :has-error="Boolean(reviewErrors.comment)" placeholder="Ürün deneyiminizi paylaşın..." />
              <p v-if="reviewErrors.comment" class="text-xs text-[#CC0C39] mt-1">{{ reviewErrors.comment }}</p>
            </div>
            <AtomsBaseButton type="submit" variant="primary" size="sm">Yorumu Gönder</AtomsBaseButton>
          </form>
        </div>

        <div class="lg:col-span-8 space-y-4">
          <article v-for="rev in reviews" :key="rev.id" class="border-b border-gray-200 dark:border-slate-700 pb-4">
            <div class="flex items-center gap-2">
              <AtomsBaseAvatar :name="rev.userName" size="sm" />
              <span class="text-sm font-medium">{{ rev.userName }}</span>
              <AtomsBaseBadge v-if="rev.verifiedPurchase" variant="success">Doğrulanmış Alışveriş</AtomsBaseBadge>
            </div>
            <div class="flex items-center gap-2 mt-1.5">
              <AtomsBaseRating :rating="rev.rating" />
              <span class="text-sm font-bold">{{ rev.title }}</span>
            </div>
            <p class="text-xs text-[#565959] dark:text-slate-400 mt-0.5">{{ formatDateTR(rev.createdAt) }}</p>
            <p class="text-sm mt-2">{{ rev.comment }}</p>
          </article>
        </div>
      </section>

      <!-- Related Products -->
      <section v-if="related.length > 0" class="mt-6 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm">
        <h2 class="text-lg font-bold mb-4">Benzer Ürünler</h2>
        <OrganismsProductGrid :products="related" />
      </section>
    </template>
  </div>
</template>
