<script setup lang="ts">
import type { Product } from '~/types'
import { useFavoritesStore } from '~/stores/favorites'
import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'

interface Props {
  product: Product
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  compact: false
})

const cart = useCart()
const fav = useFavoritesStore()
const auth = useAuthStore()
const ui = useUiStore()

const isFav = computed<boolean>(() => fav.isFavorite(props.product.id))

function onToggleFavorite(): void {
  const added = fav.toggleFavorite(props.product.id, auth.user?.uid)
  ui.showToast(added ? 'Ürün favorilerinize eklendi.' : 'Ürün favorilerden çıkarıldı.', 'info')
}

function onQuickAdd(): void {
  cart.addToCart(props.product, 1)
}
</script>

<template>
  <article class="group relative flex flex-col rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 hover:shadow-md transition-shadow">
    <!-- Top badges -->
    <div class="flex items-start justify-between gap-2 mb-2 min-h-[22px]">
      <div class="flex flex-wrap gap-1">
        <AtomsBaseBadge v-if="product.isBestSeller" variant="bestseller">Çok Satan</AtomsBaseBadge>
        <AtomsBaseBadge v-else-if="product.isChoice" variant="choice">Amazon'un Seçimi</AtomsBaseBadge>
        <AtomsBaseBadge v-else-if="product.isDeal" variant="deal">Fırsat</AtomsBaseBadge>
      </div>
      <button
        type="button"
        :aria-label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        class="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
        @click="onToggleFavorite"
      >
        <AtomsBaseIcon
          name="heart"
          :size="16"
          :class="isFav ? 'text-[#CC0C39] fill-[#CC0C39]' : 'text-gray-400'"
        />
      </button>
    </div>

    <!-- Image -->
    <NuxtLink
      :to="`/product/${product.id}`"
      class="relative flex items-center justify-center rounded bg-[#F7F8F8] dark:bg-slate-800 p-3 mb-3 overflow-hidden"
      :class="compact ? 'h-36' : 'h-48'"
    >
      <img
        :src="product.images[0]"
        :alt="product.title"
        loading="lazy"
        class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
      >
      <button
        type="button"
        class="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 rounded-full bg-white/95 dark:bg-slate-900/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F1111] dark:text-slate-100 shadow border border-gray-200 dark:border-slate-600 transition-opacity"
        @click.prevent="ui.openQuickView(product)"
      >
        Hızlı Görünüm
      </button>
    </NuxtLink>

    <!-- Brand & Title -->
    <NuxtLink :to="`/brand/${product.brandSlug}`" class="text-[11px] text-[#565959] dark:text-slate-400 hover:underline">
      {{ product.brand }}
    </NuxtLink>
    <NuxtLink
      :to="`/product/${product.id}`"
      class="text-sm font-medium text-[#0F1111] dark:text-slate-100 hover:text-[#C7511F] line-clamp-2 min-h-[2.5rem] mt-0.5"
    >
      {{ product.title }}
    </NuxtLink>

    <!-- Rating -->
    <div class="mt-1.5">
      <AtomsBaseRating :rating="product.rating" :review-count="product.reviewCount" />
    </div>

    <!-- Price -->
    <div class="mt-2">
      <MoleculesProductPrice
        :price="product.price"
        :original-price="product.originalPrice"
        :discount-percent="product.discountPercent"
        :installment-count="compact ? undefined : product.installmentCount"
        :size="compact ? 'sm' : 'md'"
      />
    </div>

    <!-- Prime & stock -->
    <div class="mt-2 flex items-center gap-2 text-xs">
      <AtomsBaseBadge v-if="product.isPrime" variant="prime">prime</AtomsBaseBadge>
      <span v-if="product.isPrime" class="text-[#565959] dark:text-slate-400">Ücretsiz Hızlı Kargo</span>
    </div>

    <!-- Add button -->
    <div class="mt-auto pt-3">
      <AtomsBaseButton variant="primary" size="sm" full-width @click="onQuickAdd">
        Sepete Ekle
      </AtomsBaseButton>
    </div>
  </article>
</template>
