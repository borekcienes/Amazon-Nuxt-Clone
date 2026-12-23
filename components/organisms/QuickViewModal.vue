<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const cart = useCart()
const qty = ref(1)

const product = computed(() => ui.quickViewProduct)

function add(): void {
  if (!product.value) return
  cart.addToCart(product.value, qty.value)
  ui.closeQuickView()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-pop">
    <div v-if="ui.isQuickViewOpen && product" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="ui.closeQuickView()" />
      <div class="modal-panel relative w-full max-w-2xl rounded-lg bg-white dark:bg-slate-900 shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2">
        <button
          type="button"
          aria-label="Kapat"
          class="absolute top-3 right-3 z-10 p-1 rounded-full bg-white/80 dark:bg-slate-800"
          @click="ui.closeQuickView()"
        >
          <AtomsBaseIcon name="close" :size="18" />
        </button>

        <div class="bg-[#F7F8F8] dark:bg-slate-800 p-6 flex items-center justify-center">
          <img :src="product.images[0]" :alt="product.title" class="max-h-64 object-contain">
        </div>

        <div class="p-5 flex flex-col gap-3">
          <p class="text-xs text-[#007185] dark:text-cyan-300 font-semibold">{{ product.brand }}</p>
          <h2 class="text-base font-bold text-[#0F1111] dark:text-slate-100">{{ product.title }}</h2>
          <AtomsBaseRating :rating="product.rating" :review-count="product.reviewCount" show-value />
          <MoleculesProductPrice
            :price="product.price"
            :original-price="product.originalPrice"
            :discount-percent="product.discountPercent"
            :installment-count="product.installmentCount"
          />
          <ul class="text-xs text-[#565959] dark:text-slate-300 space-y-1 list-disc pl-4">
            <li v-for="feat in product.shortFeatures.slice(0, 3)" :key="feat">{{ feat }}</li>
          </ul>
          <div class="mt-auto flex items-center gap-3 pt-2">
            <MoleculesQuantitySelector v-model="qty" />
            <AtomsBaseButton variant="primary" class="flex-1" @click="add">Sepete Ekle</AtomsBaseButton>
          </div>
          <NuxtLink :to="`/product/${product.id}`" class="text-xs text-center text-[#007185] dark:text-cyan-300 hover:underline" @click="ui.closeQuickView()">
            Tüm ürün detaylarını gör →
          </NuxtLink>
        </div>
      </div>
    </div>
    </Transition>
  </Teleport>
</template>
