<script setup lang="ts">
import { useOrdersStore } from '~/stores/orders'
import { formatDateTR } from '~/utils/format'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const route = useRoute()
const orders = useOrdersStore()
const toast = useToast()

const order = computed(() => orders.getOrderById(String(route.params.id || '')))

async function handleCancel(): Promise<void> {
  if (!order.value) return
  await orders.cancelOrder(order.value.id)
  toast.show('Sipariş iptal edildi.', 'info')
}

useHead({ title: 'Sipariş Detayı — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-4">
    <MoleculesBreadcrumb
      :items="[
        { label: 'Hesabım', to: '/account' },
        { label: 'Siparişlerim', to: '/account/orders' },
        { label: order?.orderNumber || 'Detay' }
      ]"
    />

    <MoleculesEmptyState
      v-if="!order"
      title="Sipariş bulunamadı"
      description="Bu sipariş numarasına ait bir kayıt bulunamadı."
      cta-label="Siparişlerime Dön"
      cta-to="/account/orders"
    />

    <div v-else class="rounded-lg bg-white dark:bg-slate-900 p-5 shadow-sm border border-gray-200 dark:border-slate-700 space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-xl font-bold">Sipariş #{{ order.orderNumber }}</h1>
          <p class="text-xs text-[#565959] dark:text-slate-400">Tarih: {{ formatDateTR(order.createdAt) }} • Tahmini Teslimat: {{ order.estimatedDelivery }}</p>
        </div>
        <div class="flex items-center gap-3">
          <MoleculesOrderStatusBadge :status="order.status" />
          <AtomsBaseButton v-if="order.status === 'Hazırlanıyor'" variant="danger" size="sm" @click="handleCancel">
            İptal Et
          </AtomsBaseButton>
        </div>
      </div>

      <AtomsBaseDivider />

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <h2 class="font-bold mb-1">Teslimat Adresi</h2>
          <p>{{ order.shippingAddress.fullName }}</p>
          <p class="text-[#565959] dark:text-slate-400">{{ order.shippingAddress.streetAddress }}</p>
          <p class="text-[#565959] dark:text-slate-400">{{ order.shippingAddress.district }} / {{ order.shippingAddress.city }} {{ order.shippingAddress.postalCode }}</p>
        </div>
        <div>
          <h2 class="font-bold mb-1">Ödeme Özeti</h2>
          <p class="text-[#565959] dark:text-slate-400">{{ order.paymentMethod }}</p>
          <div class="mt-2">
            <span class="font-semibold">Genel Toplam: </span>
            <AtomsBasePrice :amount="order.total" size="md" />
          </div>
        </div>
      </div>

      <AtomsBaseDivider />

      <div class="space-y-3">
        <h2 class="font-bold">Ürünler</h2>
        <div v-for="item in order.items" :key="item.productId" class="flex items-center gap-4 border-b border-gray-100 dark:border-slate-800 pb-3">
          <img :src="item.image" :alt="item.title" class="w-16 h-16 object-contain rounded bg-gray-50 dark:bg-slate-800 p-1">
          <div class="flex-1 min-w-0">
            <NuxtLink :to="`/product/${item.productId}`" class="text-sm font-medium hover:text-[#C7511F]">{{ item.title }}</NuxtLink>
            <p class="text-xs text-[#565959] dark:text-slate-400">Adet: {{ item.quantity }} • Satıcı: {{ item.seller }}</p>
          </div>
          <AtomsBasePrice :amount="item.price * item.quantity" size="sm" />
        </div>
      </div>
    </div>
  </div>
</template>
