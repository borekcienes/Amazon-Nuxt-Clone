<script setup lang="ts">
interface Props {
  variant?: 'deal' | 'prime' | 'bestseller' | 'choice' | 'success' | 'neutral' | 'warning'
  size?: 'xs' | 'sm'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  size: 'xs'
})

const badgeClass = computed<string>(() => {
  switch (props.variant) {
    case 'deal':
      return 'bg-[#CC0C39] text-white'
    case 'prime':
      return 'bg-[#00A8E1] text-white'
    case 'bestseller':
      return 'bg-[#E67A00] text-white'
    case 'choice':
      return 'bg-[#232F3E] text-white'
    case 'success':
      return 'bg-[#067D62] text-white'
    case 'warning':
      return 'bg-[#FFA41C] text-[#0F1111]'
    default:
      return 'bg-gray-200 dark:bg-slate-700 text-[#0F1111] dark:text-slate-100'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center font-bold rounded-sm tracking-tight"
    :class="[badgeClass, size === 'xs' ? 'px-1.5 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs']"
  >
    <slot />
  </span>
</template>
