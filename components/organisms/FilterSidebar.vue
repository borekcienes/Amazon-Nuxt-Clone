<script setup lang="ts">
import type { Brand, Category } from '~/types'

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
</script>

<template>
  <aside class="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 h-fit">
    <div class="flex items-center justify-between mb-2">
      <h2 class="text-sm font-bold text-[#0F1111] dark:text-slate-100 flex items-center gap-1.5">
        <AtomsBaseIcon name="filter" :size="16" />
        <span>Filtreler</span>
      </h2>
      <button type="button" class="text-xs text-[#007185] dark:text-cyan-300 hover:underline" @click="emit('reset')">
        Temizle
      </button>
    </div>

    <MoleculesFilterGroup title="Teslimat & Fırsatlar">
      <AtomsBaseCheckbox
        :model-value="primeOnly"
        label="Sadece Prime Ürünler"
        @update:model-value="emit('update:primeOnly', $event)"
      />
      <AtomsBaseCheckbox
        :model-value="dealOnly"
        label="İndirimli / Fırsat Ürünleri"
        @update:model-value="emit('update:dealOnly', $event)"
      />
    </MoleculesFilterGroup>

    <MoleculesFilterGroup title="Kategori">
      <button
        type="button"
        class="block w-full text-left text-xs py-0.5 hover:text-[#C7511F]"
        :class="!selectedCategory ? 'font-bold text-[#C7511F]' : 'text-[#0F1111] dark:text-slate-200'"
        @click="emit('update:selectedCategory', '')"
      >
        Tüm Kategoriler
      </button>
      <button
        v-for="cat in categories"
        :key="cat.slug"
        type="button"
        class="block w-full text-left text-xs py-0.5 hover:text-[#C7511F]"
        :class="selectedCategory === cat.slug ? 'font-bold text-[#C7511F]' : 'text-[#0F1111] dark:text-slate-200'"
        @click="emit('update:selectedCategory', cat.slug)"
      >
        {{ cat.name }}
      </button>
    </MoleculesFilterGroup>

    <MoleculesFilterGroup title="Marka">
      <button
        type="button"
        class="block w-full text-left text-xs py-0.5 hover:text-[#C7511F]"
        :class="!selectedBrand ? 'font-bold text-[#C7511F]' : 'text-[#0F1111] dark:text-slate-200'"
        @click="emit('update:selectedBrand', '')"
      >
        Tüm Markalar
      </button>
      <button
        v-for="brand in brands"
        :key="brand.slug"
        type="button"
        class="block w-full text-left text-xs py-0.5 hover:text-[#C7511F]"
        :class="selectedBrand === brand.slug ? 'font-bold text-[#C7511F]' : 'text-[#0F1111] dark:text-slate-200'"
        @click="emit('update:selectedBrand', brand.slug)"
      >
        {{ brand.name }}
      </button>
    </MoleculesFilterGroup>

    <MoleculesFilterGroup title="Fiyat Aralığı (TL)">
      <div class="flex items-center gap-2">
        <AtomsBaseInput
          type="number"
          placeholder="En az"
          :model-value="minPrice"
          @update:model-value="emit('update:minPrice', $event)"
        />
        <span class="text-xs text-gray-400">-</span>
        <AtomsBaseInput
          type="number"
          placeholder="En çok"
          :model-value="maxPrice"
          @update:model-value="emit('update:maxPrice', $event)"
        />
      </div>
      <AtomsBaseButton variant="outline" size="sm" full-width class="mt-2" @click="emit('applyPrice')">
        Uygula
      </AtomsBaseButton>
    </MoleculesFilterGroup>

    <MoleculesFilterGroup title="Müşteri Değerlendirmesi">
      <button
        v-for="star in [4, 3, 2]"
        :key="star"
        type="button"
        class="flex items-center gap-1.5 text-xs hover:text-[#C7511F]"
        :class="minRating === star ? 'font-bold text-[#C7511F]' : ''"
        @click="emit('update:minRating', minRating === star ? 0 : star)"
      >
        <AtomsBaseRating :rating="star" />
        <span>ve üzeri</span>
      </button>
    </MoleculesFilterGroup>
  </aside>
</template>
