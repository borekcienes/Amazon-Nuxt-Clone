<script setup lang="ts">
interface Props {
  rating: number
  reviewCount?: number
  showValue?: boolean
  size?: 'sm' | 'md'
}

withDefaults(defineProps<Props>(), {
  showValue: false,
  size: 'sm'
})
</script>

<template>
  <div class="inline-flex items-center gap-1" :aria-label="`${rating.toFixed(1)} yıldız / 5`">
    <span v-if="showValue" class="text-xs font-medium text-[#0F1111] dark:text-slate-100">{{ rating.toFixed(1) }}</span>
    <span class="inline-flex items-center" :class="size === 'sm' ? 'text-sm' : 'text-base'">
      <span
        v-for="star in 5"
        :key="star"
        :class="star <= Math.round(rating) ? 'text-[#FFA41C]' : 'text-gray-300 dark:text-slate-600'"
      >★</span>
    </span>
    <span v-if="reviewCount !== undefined" class="text-xs text-[#007185] dark:text-cyan-300">
      {{ reviewCount.toLocaleString('tr-TR') }}
    </span>
  </div>
</template>
