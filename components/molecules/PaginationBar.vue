<script setup lang="ts">
interface Props {
  page: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  change: [page: number]
}>()

const pages = computed<number[]>(() => {
  const list: number[] = []
  const start = Math.max(1, props.page - 2)
  const end = Math.min(props.totalPages, start + 4)
  for (let i = start; i <= end; i += 1) {
    list.push(i)
  }
  return list
})
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Sayfalama" class="flex items-center justify-center gap-1.5 py-6">
    <AtomsBaseButton
      variant="outline"
      size="sm"
      :disabled="page <= 1"
      @click="emit('change', page - 1)"
    >
      <AtomsBaseIcon name="chevron-left" :size="14" />
      <span>Önceki</span>
    </AtomsBaseButton>

    <button
      v-for="p in pages"
      :key="p"
      type="button"
      class="h-8 min-w-[2rem] rounded-full border text-xs font-semibold transition-colors"
      :class="
        p === page
          ? 'border-[#0F1111] bg-[#0F1111] text-white dark:bg-amber-400 dark:text-[#0F1111] dark:border-amber-400'
          : 'border-[#D5D9D9] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#0F1111] dark:text-slate-100 hover:bg-gray-100'
      "
      @click="emit('change', p)"
    >
      {{ p }}
    </button>

    <AtomsBaseButton
      variant="outline"
      size="sm"
      :disabled="page >= totalPages"
      @click="emit('change', page + 1)"
    >
      <span>Sonraki</span>
      <AtomsBaseIcon name="chevron-right" :size="14" />
    </AtomsBaseButton>
  </nav>
</template>
