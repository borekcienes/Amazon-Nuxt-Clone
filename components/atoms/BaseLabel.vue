<script setup lang="ts">
interface Props {
  forId?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  required: false
})
</script>

<template>
  <label :for="forId" class="block text-sm font-bold text-[#0F1111] dark:text-slate-100 mb-1">
    <slot />
    <span v-if="required" class="text-[#CC0C39] ml-0.5">*</span>
  </label>
</template>
