<script setup lang="ts">
interface Props {
  active?: boolean
}

withDefaults(defineProps<Props>(), {
  active: false
})
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors"
    :class="
      active
        ? 'border-[#007185] bg-[#E7F4F5] text-[#007185] dark:bg-cyan-950 dark:text-cyan-200'
        : 'border-[#D5D9D9] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#0F1111] dark:text-slate-200'
    "
  >
    <slot />
  </span>
</template>
