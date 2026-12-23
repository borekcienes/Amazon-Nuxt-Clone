<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  fullWidth: false
})

const variantClasses = computed<string>(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-[#FFD814] hover:bg-[#F7CA00] border-[#FCD200] text-[#0F1111]'
    case 'secondary':
      return 'bg-[#FFA41C] hover:bg-[#FA8900] border-[#FF8F00] text-[#0F1111]'
    case 'outline':
      return 'bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 border-[#D5D9D9] dark:border-slate-600 text-[#0F1111] dark:text-slate-100'
    case 'ghost':
      return 'bg-transparent hover:bg-gray-100 dark:hover:bg-slate-800 border-transparent text-[#007185] dark:text-cyan-300'
    case 'danger':
      return 'bg-[#CC0C39] hover:bg-[#a60a2f] border-[#CC0C39] text-white'
    case 'dark':
      return 'bg-[#232F3E] hover:bg-[#131921] border-[#232F3E] text-white'
    default:
      return ''
  }
})

const sizeClasses = computed<string>(() => {
  switch (props.size) {
    case 'sm':
      return 'text-xs px-3 py-1.5 rounded-full'
    case 'lg':
      return 'text-sm px-6 py-2.5 rounded-full font-semibold'
    default:
      return 'text-sm px-4 py-2 rounded-full'
  }
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center gap-2 border font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#007185]"
    :class="[variantClasses, sizeClasses, fullWidth ? 'w-full' : '']"
  >
    <span v-if="loading" class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
    <slot />
  </button>
</template>
