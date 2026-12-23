<script setup lang="ts">
const cart = useCart()

useHead({ title: 'Alışveriş Sepeti — Amazon.com.tr Klon' })
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-6">
    <div v-if="cart.isEmpty.value" class="py-8">
      <MoleculesEmptyState
        title="Alışveriş sepetiniz boş"
        description="Günün fırsatlarına göz atabilir veya kategoriler arasında dolaşarak sepetinize ürün ekleyebilirsiniz."
        cta-label="Alışverişe Başla"
        cta-to="/"
      />
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div class="lg:col-span-9 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm">
        <div class="flex items-end justify-between border-b border-gray-200 dark:border-slate-700 pb-3 mb-2">
          <h1 class="text-2xl font-bold">Alışveriş Sepeti</h1>
          <span class="hidden sm:inline text-xs text-[#565959] dark:text-slate-400">Fiyat</span>
        </div>

        <MoleculesCartItemCard
          v-for="item in cart.items.value"
          :key="item.productId"
          :item="item"
          @update-quantity="cart.updateQty"
          @remove="cart.removeFromCart"
          @save-for-later="cart.saveForLater"
          @toggle-gift="cart.toggleGift"
        />

        <div class="text-right pt-4 text-base">
          <span>Ara Toplam ({{ cart.totalQuantity.value }} ürün): </span>
          <AtomsBasePrice :amount="cart.subtotal.value" size="md" />
        </div>
      </div>

      <aside class="lg:col-span-3 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm h-fit space-y-4">
        <div v-if="cart.qualifiesForFreeShipping.value" class="text-xs text-[#007600] dark:text-emerald-400 flex items-start gap-2">
          <AtomsBaseIcon name="check" :size="16" class="shrink-0 mt-0.5" />
          <span>Siparişiniz <strong>Ücretsiz Kargo</strong> için uygundur!</span>
        </div>
        <div v-else class="text-xs text-[#565959] dark:text-slate-300">
          Ücretsiz kargo için sepetinize
          <AtomsBasePrice :amount="cart.amountLeftForFreeShipping.value" size="sm" />
          daha ürün ekleyin.
        </div>

        <div class="text-base font-medium">
          <p class="text-xs text-[#565959] dark:text-slate-400">Ara Toplam ({{ cart.totalQuantity.value }} ürün)</p>
          <AtomsBasePrice :amount="cart.subtotal.value" size="lg" />
        </div>

        <NuxtLink to="/checkout" class="block">
          <AtomsBaseButton variant="primary" full-width>Alışverişi Tamamla</AtomsBaseButton>
        </NuxtLink>
      </aside>
    </div>

    <!-- Saved for later -->
    <section v-if="cart.savedForLater.value.length > 0" class="mt-6 rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm">
      <h2 class="text-lg font-bold mb-3">Daha Sonra Almak Üzere Kaydedilenler ({{ cart.savedForLater.value.length }})</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="item in cart.savedForLater.value"
          :key="item.productId"
          class="rounded-lg border border-gray-200 dark:border-slate-700 p-3 flex flex-col gap-2"
        >
          <img :src="item.image" :alt="item.title" class="h-28 object-contain mx-auto">
          <p class="text-xs font-medium line-clamp-2">{{ item.title }}</p>
          <AtomsBasePrice :amount="item.price" size="sm" />
          <div class="mt-auto flex flex-col gap-1.5">
            <AtomsBaseButton variant="outline" size="sm" full-width @click="cart.moveSavedToCart(item.productId)">Sepete Taşı</AtomsBaseButton>
            <button type="button" class="text-xs text-[#CC0C39] hover:underline" @click="cart.removeSaved(item.productId)">Kaldır</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
