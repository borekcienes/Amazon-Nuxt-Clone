<script setup lang="ts">
import type { CartItem } from '~/types'

interface Props {
  item: CartItem
}

defineProps<Props>()

const emit = defineEmits<{
  updateQuantity: [productId: string, quantity: number]
  remove: [productId: string]
  saveForLater: [productId: string]
  toggleGift: [productId: string]
}>()
</script>

<template>
  <div class="flex flex-col sm:flex-row gap-4 py-4 border-b border-gray-200 dark:border-slate-700">
    <NuxtLink :to="`/product/${item.productId}`" class="shrink-0 w-28 h-28 bg-gray-50 dark:bg-slate-800 rounded p-2 flex items-center justify-center">
      <img :src="item.image" :alt="item.title" class="max-h-full max-w-full object-contain">
    </NuxtLink>

    <div class="flex-1 min-w-0">
      <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <NuxtLink :to="`/product/${item.productId}`" class="text-sm sm:text-base font-medium text-[#0F1111] dark:text-slate-100 hover:text-[#C7511F] line-clamp-2">
          {{ item.title }}
        </NuxtLink>
        <div class="shrink-0">
          <AtomsBasePrice :amount="item.price * item.quantity" size="md" />
        </div>
      </div>

      <p class="text-xs text-[#007600] dark:text-emerald-400 mt-1">Stokta var</p>
      <div class="flex items-center gap-2 mt-1 flex-wrap">
        <AtomsBaseBadge v-if="item.isPrime" variant="prime">prime</AtomsBaseBadge>
        <span class="text-xs text-[#565959] dark:text-slate-400">Satıcı: {{ item.seller }}</span>
      </div>

      <div v-if="Object.keys(item.selectedVariants).length > 0" class="flex flex-wrap gap-2 mt-1.5 text-xs text-[#565959] dark:text-slate-300">
        <span v-for="(val, key) in item.selectedVariants" :key="key">
          <strong>{{ key }}:</strong> {{ val }}
        </span>
      </div>

      <div class="mt-2">
        <AtomsBaseCheckbox
          :model-value="item.isGift"
          label="Bu bir hediyedir"
          @update:model-value="emit('toggleGift', item.productId)"
        />
      </div>

      <div class="mt-3 flex items-center flex-wrap gap-3">
        <MoleculesQuantitySelector
          :model-value="item.quantity"
          @update:model-value="emit('updateQuantity', item.productId, $event)"
        />
        <button type="button" class="text-xs text-[#007185] dark:text-cyan-300 hover:underline" @click="emit('remove', item.productId)">
          Sil
        </button>
        <span class="text-gray-300">|</span>
        <button type="button" class="text-xs text-[#007185] dark:text-cyan-300 hover:underline" @click="emit('saveForLater', item.productId)">
          Daha sonra al
        </button>
      </div>
    </div>
  </div>
</template>
