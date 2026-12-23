<script setup lang="ts">
interface Props {
  title: string
  description: string
  ctaLabel?: string
  ctaTo?: string
}

defineProps<Props>()
</script>

<template>
  <div class="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center max-w-xl mx-auto">
    <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-slate-800 text-[#007185] dark:text-cyan-300">
      <AtomsBaseIcon name="package" :size="24" />
    </div>
    <h2 class="text-lg font-bold text-[#0F1111] dark:text-slate-100">{{ title }}</h2>
    <p class="mt-1 text-sm text-[#565959] dark:text-slate-400">{{ description }}</p>
    <NuxtLink v-if="ctaLabel && ctaTo" :to="ctaTo" class="inline-block mt-4">
      <AtomsBaseButton variant="primary">{{ ctaLabel }}</AtomsBaseButton>
    </NuxtLink>
  </div>
</template>
