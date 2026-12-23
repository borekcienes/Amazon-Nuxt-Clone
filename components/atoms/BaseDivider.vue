<script setup lang="ts">
interface Props {
  label?: string
}

withDefaults(defineProps<Props>(), {
  label: ''
})
</script>

<template>
  <div v-if="label" class="relative flex items-center py-2">
    <div class="flex-grow border-t border-[#D5D9D9] dark:border-slate-700" />
    <span class="mx-3 shrink-0 text-xs text-[#565959] dark:text-slate-400">{{ label }}</span>
    <div class="flex-grow border-t border-[#D5D9D9] dark:border-slate-700" />
  </div>
  <div v-else class="w-full border-t border-[#D5D9D9] dark:border-slate-700" />
</template>
