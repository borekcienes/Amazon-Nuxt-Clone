<script setup lang="ts">
import type { Product, ProductQueryParams } from '~/types'
import { useUiStore } from '~/stores/ui'

const route = useRoute()
const ui = useUiStore()
const { categories, brands, lastMeta, loading, fetchCategories, fetchBrands, searchProducts } = useProducts()

const q = computed<string>(() => String(route.query.q || ''))
const products = ref<Product[]>([])
const selectedCategory = ref('')
const selectedBrand = ref('')
const primeOnly = ref(false)
const dealOnly = ref(false)
const minRating = ref(0)
const minPrice = ref('')
const maxPrice = ref('')
const sort = ref<NonNullable<ProductQueryParams['sort']>>('featured')
const page = ref(1)

const sortOptions = [
  { label: 'Öne Çıkanlar', value: 'featured' },
  { label: 'Fiyat: Düşükten Yükseğe', value: 'price-asc' },
  { label: 'Fiyat: Yüksekten Düşüğe', value: 'price-desc' },
  { label: 'En Yüksek Puan', value: 'rating' }
]

async function runSearch(): Promise<void> {
  await Promise.all([fetchCategories(), fetchBrands()])
  products.value = await searchProducts({
    q: q.value || undefined,
    category: selectedCategory.value || undefined,
    brand: selectedBrand.value || undefined,
    prime: primeOnly.value || undefined,
    deal: dealOnly.value || undefined,
    minRating: minRating.value || undefined,
    minPrice: minPrice.value ? Number(minPrice.value) : undefined,
    maxPrice: maxPrice.value ? Number(maxPrice.value) : undefined,
    sort: sort.value,
    page: page.value,
    limit: 12
  })
}

function resetFilters(): void {
  selectedCategory.value = ''
  selectedBrand.value = ''
  primeOnly.value = false
  dealOnly.value = false
  minRating.value = 0
  minPrice.value = ''
  maxPrice.value = ''
  page.value = 1
  void runSearch()
}

watch([q, selectedCategory, selectedBrand, primeOnly, dealOnly, minRating, sort, page], () => {
  void runSearch()
})

await runSearch()

useSeoMeta({
  title: () => (q.value ? `"${q.value}" Arama Sonuçları — Amazon.com.tr Klon` : 'Ürün Arama — Amazon.com.tr Klon'),
  description: () => 'Kategori, marka, fiyat ve puan filtreleriyle hızlı ürün arama sonuçları.',
  ogTitle: () => (q.value ? `"${q.value}" Arama Sonuçları — Amazon.com.tr Klon` : 'Ürün Arama — Amazon.com.tr Klon'),
  ogDescription: () => 'Kategori, marka, fiyat ve puan filtreleriyle hızlı ürün arama sonuçları.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-4">
    <div class="rounded-lg bg-white dark:bg-slate-900 p-4 mb-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h1 class="text-lg font-bold">
          <template v-if="q">"{{ q }}" için arama sonuçları</template>
          <template v-else>Tüm Ürünler</template>
        </h1>
        <p v-if="lastMeta" class="text-xs text-[#565959] dark:text-slate-400">
          Toplam {{ lastMeta.total }} ürün bulundu
        </p>
      </div>
      <div class="flex items-center gap-2 w-full sm:w-auto">
        <AtomsBaseButton variant="outline" size="sm" class="lg:hidden shrink-0" @click="ui.isMobileFilterOpen = true">
          <AtomsBaseIcon name="filter" :size="14" />
          <span>Filtreler</span>
        </AtomsBaseButton>
        <div class="flex-1 sm:w-56">
        <AtomsBaseSelect
          :model-value="sort"
          :options="sortOptions"
          @update:model-value="sort = $event as NonNullable<ProductQueryParams['sort']>; page = 1"
        />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4">
      <div class="hidden lg:block">
      <OrganismsFilterSidebar
        :categories="categories"
        :brands="brands"
        :selected-category="selectedCategory"
        :selected-brand="selectedBrand"
        :prime-only="primeOnly"
        :deal-only="dealOnly"
        :min-rating="minRating"
        :min-price="minPrice"
        :max-price="maxPrice"
        @update:selected-category="selectedCategory = $event; page = 1"
        @update:selected-brand="selectedBrand = $event; page = 1"
        @update:prime-only="primeOnly = $event; page = 1"
        @update:deal-only="dealOnly = $event; page = 1"
        @update:min-rating="minRating = $event; page = 1"
        @update:min-price="minPrice = $event"
        @update:max-price="maxPrice = $event"
        @apply-price="page = 1; runSearch()"
        @reset="resetFilters"
      />
      </div>

      <div>
        <OrganismsProductGrid :products="products" :loading="loading" />
        <MoleculesPaginationBar
          v-if="lastMeta"
          :page="lastMeta.page"
          :total-pages="lastMeta.totalPages"
          @change="page = $event"
        />
      </div>
    </div>

    <OrganismsMobileFilterDrawer
      :categories="categories"
      :brands="brands"
      :selected-category="selectedCategory"
      :selected-brand="selectedBrand"
      :prime-only="primeOnly"
      :deal-only="dealOnly"
      :min-rating="minRating"
      :min-price="minPrice"
      :max-price="maxPrice"
      @update:selected-category="selectedCategory = $event; page = 1"
      @update:selected-brand="selectedBrand = $event; page = 1"
      @update:prime-only="primeOnly = $event; page = 1"
      @update:deal-only="dealOnly = $event; page = 1"
      @update:min-rating="minRating = $event; page = 1"
      @update:min-price="minPrice = $event"
      @update:max-price="maxPrice = $event"
      @apply-price="page = 1; runSearch()"
      @reset="resetFilters"
    />
  </div>
</template>
