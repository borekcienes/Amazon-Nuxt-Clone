<script setup lang="ts">
import type { Product, ProductQueryParams } from '~/types'
import { useUiStore } from '~/stores/ui'

const route = useRoute()
const ui = useUiStore()
const slug = computed<string>(() => String(route.params.slug || ''))
const { categories, brands, lastMeta, loading, fetchCategories, fetchBrands, searchProducts } = useProducts()

const products = ref<Product[]>([])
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
  { label: 'En Yüksek Puan', value: 'rating' },
  { label: 'En Yüksek İndirim', value: 'discount' }
]

const currentCategory = computed(() => categories.value.find((c) => c.slug === slug.value))

async function loadData(): Promise<void> {
  await Promise.all([fetchCategories(), fetchBrands()])
  products.value = await searchProducts({
    category: slug.value,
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
  selectedBrand.value = ''
  primeOnly.value = false
  dealOnly.value = false
  minRating.value = 0
  minPrice.value = ''
  maxPrice.value = ''
  page.value = 1
  void loadData()
}

watch([slug, selectedBrand, primeOnly, dealOnly, minRating, sort, page], () => {
  void loadData()
})

await loadData()

useSeoMeta({
  title: () => `${currentCategory.value?.name || 'Kategori'} — Amazon.com.tr Klon`,
  description: () => currentCategory.value?.description || 'Kategori ürünleri, filtreleme ve sıralama.',
  ogTitle: () => `${currentCategory.value?.name || 'Kategori'} — Amazon.com.tr Klon`,
  ogDescription: () => currentCategory.value?.description || 'Kategori ürünleri, filtreleme ve sıralama.',
  ogType: 'website'
})
</script>

<template>
  <div :class="['moda'].includes(slug) ? 'max-w-[1280px] mx-auto px-3 sm:px-4 py-4' : 'w-full px-3 sm:px-4 lg:px-5 py-4'">
    <MoleculesBreadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: currentCategory?.name || slug }
      ]"
    />

    <div class="rounded-lg bg-white dark:bg-slate-900 p-4 mb-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-bold">{{ currentCategory?.name || slug }}</h1>
        <p class="text-xs text-[#565959] dark:text-slate-400 mt-0.5">
          {{ currentCategory?.description || 'Kategori ürünleri' }}
          <span v-if="lastMeta"> • {{ lastMeta.total }} sonuç</span>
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
        :selected-category="slug"
        :selected-brand="selectedBrand"
        :prime-only="primeOnly"
        :deal-only="dealOnly"
        :min-rating="minRating"
        :min-price="minPrice"
        :max-price="maxPrice"
        @update:selected-category="navigateTo($event ? `/category/${$event}` : '/search')"
        @update:selected-brand="selectedBrand = $event; page = 1"
        @update:prime-only="primeOnly = $event; page = 1"
        @update:deal-only="dealOnly = $event; page = 1"
        @update:min-rating="minRating = $event; page = 1"
        @update:min-price="minPrice = $event"
        @update:max-price="maxPrice = $event"
        @apply-price="page = 1; loadData()"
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
      :selected-category="slug"
      :selected-brand="selectedBrand"
      :prime-only="primeOnly"
      :deal-only="dealOnly"
      :min-rating="minRating"
      :min-price="minPrice"
      :max-price="maxPrice"
      @update:selected-category="navigateTo($event ? `/category/${$event}` : '/search')"
      @update:selected-brand="selectedBrand = $event; page = 1"
      @update:prime-only="primeOnly = $event; page = 1"
      @update:deal-only="dealOnly = $event; page = 1"
      @update:min-rating="minRating = $event; page = 1"
      @update:min-price="minPrice = $event"
      @update:max-price="maxPrice = $event"
      @apply-price="page = 1; loadData()"
      @reset="resetFilters"
    />
  </div>
</template>
