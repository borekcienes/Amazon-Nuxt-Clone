<script setup lang="ts">
import type { Review } from '~/types'
import { formatDateTR } from '~/utils/format'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const myReviews = ref<Review[]>([])

onMounted(() => {
  if (!import.meta.client) return
  const collected: Review[] = []
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i)
    if (key && key.startsWith('amazon_tr_reviews_')) {
      try {
        const list = JSON.parse(localStorage.getItem(key) || '[]') as Review[]
        collected.push(...list.filter((r) => !r.id.startsWith('seed-')))
      } catch {
        // ignore
      }
    }
  }
  myReviews.value = collected.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
})

useHead({ title: 'Değerlendirmelerim — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-4">
    <h1 class="text-xl font-bold">Değerlendirmelerim</h1>
    <MoleculesEmptyState
      v-if="myReviews.length === 0"
      title="Henüz bir değerlendirme yazmadınız"
      description="Ürün detay sayfalarından deneyimlerinizi paylaşarak diğer müşterilere yardımcı olabilirsiniz."
      cta-label="Ürünleri İncele"
      cta-to="/bestsellers"
    />
    <div v-else class="space-y-3">
      <article v-for="rev in myReviews" :key="rev.id" class="rounded-lg bg-white dark:bg-slate-900 p-4 border border-gray-200 dark:border-slate-700 shadow-sm">
        <div class="flex items-center gap-2">
          <AtomsBaseRating :rating="rev.rating" />
          <span class="font-bold text-sm">{{ rev.title }}</span>
        </div>
        <p class="text-xs text-[#565959] dark:text-slate-400 mt-0.5">{{ formatDateTR(rev.createdAt) }}</p>
        <p class="text-sm mt-2">{{ rev.comment }}</p>
        <NuxtLink :to="`/product/${rev.productId}`" class="inline-block mt-2 text-xs text-[#007185] dark:text-cyan-300 hover:underline">
          Ürüne git →
        </NuxtLink>
      </article>
    </div>
  </div>
</template>
