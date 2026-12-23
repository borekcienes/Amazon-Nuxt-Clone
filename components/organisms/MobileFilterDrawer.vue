<script setup lang="ts">
import type { Brand, Category } from '~/types'
import { useUiStore } from '~/stores/ui'

interface Props {
  categories: Category[]
  brands: Brand[]
  selectedCategory: string
  selectedBrand: string
  primeOnly: boolean
  dealOnly: boolean
  minRating: number
  minPrice: string
  maxPrice: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:selectedCategory': [value: string]
  'update:selectedBrand': [value: string]
  'update:primeOnly': [value: boolean]
  'update:dealOnly': [value: boolean]
  'update:minRating': [value: number]
  'update:minPrice': [value: string]
  'update:maxPrice': [value: string]
  applyPrice: []
  reset: []
}>()

const ui = useUiStore()
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-left">
    <div v-if="ui.isMobileFilterOpen" class="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Mobil filtre paneli">
      <div class="absolute inset-0 bg-black/55" @click="ui.isMobileFilterOpen = false" />
      <aside class="relative w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col">
        <div class="flex items-center justify-between px-4 py-3 bg-[#232F3E] text-white">
          <h2 class="text-sm font-bold flex items-center gap-2">
            <AtomsBaseIcon name="filter" :size="16" />
            <span>Filtreler</span>
          </h2>
          <button type="button" aria-label="Filtre panelini kapat" @click="ui.isMobileFilterOpen = false">
            <AtomsBaseIcon name="close" :size="20" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-3">
          <OrganismsFilterSidebar
            :categories="categories"
            :brands="brands"
            :selected-category="selectedCategory"
            :selected-brand="selectedBrand"
            :prime-only="primeOnly"
            :deal-only="dealOnly"
            :min-rating="minRating"
            :min-price="minPrice"
            :max-price="maxPrice"
            @update:selected-category="emit('update:selectedCategory', $event)"
            @update:selected-brand="emit('update:selectedBrand', $event)"
            @update:prime-only="emit('update:primeOnly', $event)"
            @update:deal-only="emit('update:dealOnly', $event)"
            @update:min-rating="emit('update:minRating', $event)"
            @update:min-price="emit('update:minPrice', $event)"
            @update:max-price="emit('update:maxPrice', $event)"
            @apply-price="emit('applyPrice'); ui.isMobileFilterOpen = false"
            @reset="emit('reset'); ui.isMobileFilterOpen = false"
          />
        </div>

        <div class="p-3 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800">
          <AtomsBaseButton variant="primary" full-width @click="ui.isMobileFilterOpen = false">
            Sonuçları Gör
          </AtomsBaseButton>
        </div>
      </aside>
    </div>
    </Transition>
  </Teleport>
</template>
