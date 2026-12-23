<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  products: Product[]
  loading?: boolean
  columns?: string
}

withDefaults(defineProps<Props>(), {
  loading: false,
  columns: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
})
</script>

<template>
  <div>
    <div v-if="loading" class="grid gap-4" :class="columns">
      <div
        v-for="idx in 8"
        :key="idx"
        class="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-3"
      >
        <AtomsBaseSkeleton height="h-44" rounded="rounded-md" />
        <AtomsBaseSkeleton height="h-4" />
        <AtomsBaseSkeleton height="h-4" />
        <AtomsBaseSkeleton height="h-6" />
        <AtomsBaseSkeleton height="h-8" rounded="rounded-full" />
      </div>
    </div>

    <div v-else-if="products.length > 0" class="grid gap-4" :class="columns">
      <OrganismsProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>

    <MoleculesEmptyState
      v-else
      title="Aradığınız kriterlere uygun ürün bulunamadı"
      description="Filtreleri temizleyebilir veya farklı bir arama terimi deneyebilirsiniz."
      cta-label="Tüm Fırsatları Gör"
      cta-to="/deals"
    />
  </div>
</template>
