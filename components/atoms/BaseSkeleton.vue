<script setup lang="ts">
interface Props {
  height?: string
  rounded?: string
}

withDefaults(defineProps<Props>(), {
  height: 'h-4',
  rounded: 'rounded'
})
</script>

<template>
  <div
    class="w-full animate-pulse bg-gray-200 dark:bg-slate-700"
    :class="[height, rounded]"
    aria-hidden="true"
  />
</template>
