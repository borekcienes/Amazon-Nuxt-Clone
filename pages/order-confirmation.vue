<script setup lang="ts">
import { useOrdersStore } from '~/stores/orders'

const orders = useOrdersStore()
const lastOrder = computed(() => orders.lastOrder ?? orders.orders[0] ?? null)

useHead({ title: 'Sipariş Onaylandı — Amazon.com.tr Klon' })
</script>

<template>
  <div class="max-w-2xl mx-auto px-4 py-10">
    <div class="rounded-xl bg-white dark:bg-slate-900 p-8 shadow-sm text-center space-y-4">
      <div class="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-[#007600] flex items-center justify-center">
        <AtomsBaseIcon name="check" :size="30" />
      </div>
      <h1 class="text-2xl font-extrabold text-[#007600]">Siparişiniz alındı, teşekkür ederiz!</h1>
      <p v-if="lastOrder" class="text-sm text-[#565959] dark:text-slate-300">
        Sipariş Numarası: <strong class="text-[#0F1111] dark:text-slate-100">{{ lastOrder.orderNumber }}</strong>
      </p>
      <p v-if="lastOrder" class="text-sm">
        Tahmini Teslimat: <strong>{{ lastOrder.estimatedDelivery }}</strong>
      </p>
      <div v-if="lastOrder" class="py-2">
        <AtomsBasePrice :amount="lastOrder.total" size="lg" />
      </div>
      <div class="flex flex-wrap justify-center gap-3 pt-2">
        <NuxtLink to="/account/orders">
          <AtomsBaseButton variant="primary">Siparişlerimi Görüntüle</AtomsBaseButton>
        </NuxtLink>
        <NuxtLink to="/">
          <AtomsBaseButton variant="outline">Alışverişe Devam Et</AtomsBaseButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
