<script setup lang="ts">
interface Props {
  title: string
}

defineProps<Props>()
</script>

<template>
  <div class="py-3 border-b border-gray-200 dark:border-slate-700 last:border-b-0">
    <h3 class="text-sm font-bold text-[#0F1111] dark:text-slate-100 mb-2">{{ title }}</h3>
    <div class="space-y-1.5">
      <slot />
    </div>
  </div>
</template>
