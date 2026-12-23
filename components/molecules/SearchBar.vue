<script setup lang="ts">
import type { Category, SearchSuggestion } from '~/types'

interface Props {
  modelValue: string
  category?: string
  categories?: Category[]
  suggestions?: SearchSuggestion[]
  showSuggestions?: boolean
}

withDefaults(defineProps<Props>(), {
  category: '',
  categories: () => [],
  suggestions: () => [],
  showSuggestions: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:category': [value: string]
  submit: []
  focus: []
  blur: []
  selectSuggestion: [suggestion: SearchSuggestion]
}>()

function onCatChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update:category', target.value)
}

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <form class="relative flex flex-1 min-w-0" @submit.prevent="emit('submit')">
    <select
      aria-label="Kategori seçin"
      :value="category"
      class="hidden sm:block shrink-0 max-w-[140px] rounded-l-md border border-r-0 border-gray-300 bg-[#E6E6E6] hover:bg-[#D4D4D4] px-2 text-xs text-[#333] focus:outline-none focus:ring-2 focus:ring-[#FF9900]"
      @change="onCatChange"
    >
      <option value="">Tüm Kategoriler</option>
      <option v-for="cat in categories" :key="cat.slug" :value="cat.slug">
        {{ cat.name }}
      </option>
    </select>

    <input
      type="search"
      :value="modelValue"
      placeholder="Amazon.com.tr araması yapın"
      aria-label="Amazon.com.tr araması yapın"
      class="w-full min-w-0 bg-white text-[#0F1111] px-3 py-2 text-sm border border-transparent focus:outline-none focus:ring-2 focus:ring-[#FF9900] rounded-l-md sm:rounded-l-none"
      @input="onInput"
      @focus="emit('focus')"
      @blur="emit('blur')"
    >

    <button
      type="submit"
      aria-label="Ara"
      class="shrink-0 bg-[#FEBD69] hover:bg-[#F3A847] text-[#131921] px-3.5 rounded-r-md flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF9900]"
    >
      <AtomsBaseIcon name="search" :size="20" />
    </button>

    <div
      v-if="showSuggestions && suggestions.length > 0"
      class="absolute left-0 right-0 top-full mt-1 z-50 rounded-md border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
    >
      <button
        v-for="item in suggestions"
        :key="item.id"
        type="button"
        class="w-full px-3 py-2 text-left text-sm flex items-center justify-between hover:bg-gray-100 dark:hover:bg-slate-800 text-[#0F1111] dark:text-slate-100"
        @mousedown.prevent="emit('selectSuggestion', item)"
      >
        <span class="flex items-center gap-2 truncate">
          <AtomsBaseIcon name="search" :size="14" class="text-gray-400 shrink-0" />
          <span class="truncate">{{ item.text }}</span>
        </span>
        <span class="text-[11px] text-[#565959] dark:text-slate-400 ml-2 shrink-0">
          {{ item.type === 'category' ? 'Kategori' : item.type === 'brand' ? 'Marka' : 'Ürün' }}
        </span>
      </button>
    </div>
  </form>
</template>
