<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg'
}

withDefaults(defineProps<Props>(), {
  size: 'md'
})
</script>

<template>
  <span
    class="inline-block animate-spin rounded-full border-2 border-[#FF9900] border-t-transparent"
    :class="size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-9 w-9' : 'h-6 w-6'"
    role="status"
    aria-label="Yükleniyor"
  />
</template>
