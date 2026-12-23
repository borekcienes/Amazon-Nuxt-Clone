<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const cart = useCart()
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-right">
    <div v-if="ui.isMiniCartOpen" class="fixed inset-0 z-50 flex justify-end">
      <div class="absolute inset-0 bg-black/50" @click="ui.isMiniCartOpen = false" />
      <aside class="relative w-full max-w-sm bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col">
        <div class="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-slate-700 bg-[#131921] text-white">
          <h2 class="text-sm font-bold">Sepetim ({{ cart.totalQuantity.value }} ürün)</h2>
          <button type="button" aria-label="Sepet panelini kapat" @click="ui.isMiniCartOpen = false">
            <AtomsBaseIcon name="close" :size="20" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 space-y-3">
          <div v-if="cart.isEmpty.value" class="text-center py-10 text-sm text-[#565959] dark:text-slate-400">
            Sepetiniz şu anda boş.
          </div>

          <div
            v-for="item in cart.items.value"
            :key="item.productId"
            class="flex gap-3 border-b border-gray-100 dark:border-slate-800 pb-3"
          >
            <img :src="item.image" :alt="item.title" class="w-16 h-16 object-contain rounded bg-gray-50 dark:bg-slate-800 p-1 shrink-0">
            <div class="flex-1 min-w-0">
              <NuxtLink :to="`/product/${item.productId}`" class="text-xs font-medium line-clamp-2 hover:text-[#C7511F]" @click="ui.isMiniCartOpen = false">
                {{ item.title }}
              </NuxtLink>
              <div class="mt-1">
                <AtomsBasePrice :amount="item.price * item.quantity" size="sm" />
              </div>
              <div class="mt-2 flex items-center justify-between">
                <MoleculesQuantitySelector
                  :model-value="item.quantity"
                  @update:model-value="cart.updateQty(item.productId, $event)"
                />
                <button type="button" class="text-xs text-[#CC0C39] hover:underline" @click="cart.removeFromCart(item.productId)">
                  Sil
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="!cart.isEmpty.value" class="p-4 border-t border-gray-200 dark:border-slate-700 space-y-2.5 bg-gray-50 dark:bg-slate-800">
          <div class="flex items-center justify-between text-sm">
            <span>Ara Toplam:</span>
            <AtomsBasePrice :amount="cart.subtotal.value" size="md" />
          </div>
          <NuxtLink to="/checkout" class="block" @click="ui.isMiniCartOpen = false">
            <AtomsBaseButton variant="secondary" full-width>Alışverişi Tamamla</AtomsBaseButton>
          </NuxtLink>
          <NuxtLink to="/cart" class="block" @click="ui.isMiniCartOpen = false">
            <AtomsBaseButton variant="outline" full-width>Sepete Git</AtomsBaseButton>
          </NuxtLink>
        </div>
      </aside>
    </div>
    </Transition>
  </Teleport>
</template>
