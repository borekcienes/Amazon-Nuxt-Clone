<script setup lang="ts">
import { useOrdersStore } from '~/stores/orders'
import { formatDateTR } from '~/utils/format'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const orders = useOrdersStore()

useHead({ title: 'Siparişlerim — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-4">
    <h1 class="text-xl font-bold">Siparişlerim</h1>

    <MoleculesEmptyState
      v-if="orders.orders.length === 0"
      title="Henüz bir siparişiniz yok"
      description="Alışverişe başlayarak ilk siparişinizi oluşturabilirsiniz."
      cta-label="Ürünleri Keşfet"
      cta-to="/"
    />

    <div v-else class="space-y-4">
      <article
        v-for="order in orders.orders"
        :key="order.id"
        class="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm"
      >
        <div class="bg-[#F0F2F2] dark:bg-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div class="flex flex-wrap gap-6">
            <div>
              <p class="uppercase text-[#565959] dark:text-slate-400">Sipariş Tarihi</p>
              <p class="font-semibold">{{ formatDateTR(order.createdAt) }}</p>
            </div>
            <div>
              <p class="uppercase text-[#565959] dark:text-slate-400">Toplam</p>
              <AtomsBasePrice :amount="order.total" size="sm" />
            </div>
            <div>
              <p class="uppercase text-[#565959] dark:text-slate-400">Sipariş No</p>
              <p class="font-semibold">{{ order.orderNumber }}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <MoleculesOrderStatusBadge :status="order.status" />
            <NuxtLink :to="`/account/orders/${order.id}`" class="text-[#007185] dark:text-cyan-300 font-semibold hover:underline">
              Sipariş Detayı →
            </NuxtLink>
          </div>
        </div>
        <div class="p-4 flex items-center gap-3 overflow-x-auto">
          <img
            v-for="item in order.items"
            :key="item.productId"
            :src="item.image"
            :alt="item.title"
            class="h-16 w-16 rounded border border-gray-200 dark:border-slate-700 object-contain p-1 shrink-0"
          >
        </div>
      </article>
    </div>
  </div>
</template>
