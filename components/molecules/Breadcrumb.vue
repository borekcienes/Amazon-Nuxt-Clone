<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav aria-label="Sayfa konumu" class="flex items-center flex-wrap gap-1 text-xs text-[#565959] dark:text-slate-400 py-2">
    <template v-for="(item, idx) in items" :key="item.label + idx">
      <AtomsBaseLink v-if="item.to && idx < items.length - 1" :to="item.to">
        {{ item.label }}
      </AtomsBaseLink>
      <span v-else class="text-[#0F1111] dark:text-slate-100 font-medium truncate max-w-[260px]">
        {{ item.label }}
      </span>
      <AtomsBaseIcon v-if="idx < items.length - 1" name="chevron-right" :size="12" />
    </template>
  </nav>
</template>
