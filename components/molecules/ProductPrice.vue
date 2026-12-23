<script setup lang="ts">
interface Props {
  price: number
  originalPrice?: number
  discountPercent?: number
  installmentCount?: number
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})
</script>

<template>
  <div class="flex flex-col gap-0.5">
    <div class="flex items-center gap-2 flex-wrap">
      <AtomsBaseBadge v-if="discountPercent && discountPercent > 0" variant="deal">
        -%{{ discountPercent }}
      </AtomsBaseBadge>
      <AtomsBasePrice :amount="price" :size="size" />
    </div>
    <div v-if="originalPrice && originalPrice > price" class="flex items-center gap-1.5 text-xs text-[#565959] dark:text-slate-400">
      <span>Tavsiye edilen:</span>
      <AtomsBasePrice :amount="originalPrice" strike />
    </div>
    <p v-if="installmentCount && installmentCount > 1" class="text-[11px] text-[#007600] dark:text-emerald-400">
      Peşin fiyatına {{ installmentCount }} taksit imkânı
    </p>
  </div>
</template>
