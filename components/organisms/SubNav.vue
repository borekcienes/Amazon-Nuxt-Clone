<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const showPrimeMenu = ref(false)

const navLinks = [
  { label: 'Çok Satanlar', to: '/bestsellers' },
  { label: 'Elektronik', to: '/category/elektronik' },
  { label: 'Kitap', to: '/category/kitap' },
  { label: 'Bilgisayar', to: '/category/bilgisayar' },
  { label: 'Gözatma Geçmişi', to: '/history' },
  { label: 'Sağlık ve Bakım', to: '/category/kozmetik' },
  { label: 'Hediye Kartları', to: '/gift-cards' },
  { label: 'Günlük İhtiyaçlar', to: '/essentials' },
  { label: 'Yeni Çıkanlar', to: '/new-releases' },
  { label: 'Moda', to: '/category/moda' },
  { label: 'Günün Fırsatları', to: '/deals' },
  { label: 'Müşteri Hizmetleri', to: '/customer-service' }
]
</script>

<template>
  <nav aria-label="Alt kategori menüsü" class="bg-[#232F3E] text-white text-xs sm:text-[13px] relative z-30">
    <div class="w-full px-3 sm:px-4 lg:px-5 py-1.5 flex items-center gap-1 lg:gap-1.5 overflow-x-auto md:overflow-visible no-scrollbar">
      <button
        type="button"
        class="shrink-0 inline-flex items-center gap-1 font-bold px-2 py-1 rounded border border-transparent hover:border-white transition-colors"
        @click="ui.isMobileMenuOpen = true"
      >
        <AtomsBaseIcon name="menu" :size="16" />
        <span>Tümü</span>
      </button>

      <button
        type="button"
        class="shrink-0 inline-flex items-center gap-1 rounded-full bg-white text-[#131921] px-2.5 py-0.5 text-xs font-bold hover:bg-cyan-50 transition-all hover:scale-[1.02] active:scale-[0.98]"
        @click="ui.isAlexaOpen = true"
      >
        <span class="text-[#00A8E1] font-extrabold">alexa</span>
        <span>ile alışveriş</span>
      </button>

      <!-- Prime Hover Popover (not clipped by overflow on md+) -->
      <div
        class="relative shrink-0"
        @mouseenter="showPrimeMenu = true"
        @mouseleave="showPrimeMenu = false"
      >
        <NuxtLink
          to="/prime"
          class="inline-flex items-center gap-0.5 px-2 py-1 rounded border border-transparent hover:border-white whitespace-nowrap transition-colors"
        >
          <span>Prime</span>
          <AtomsBaseIcon name="chevron-down" :size="12" />
        </NuxtLink>
        <Transition name="dropdown-pop">
          <div
            v-if="showPrimeMenu"
            class="hidden md:block absolute left-0 top-full pt-1.5 z-50 w-72"
          >
            <div class="rounded-md bg-white text-[#0F1111] shadow-2xl border border-gray-200 p-4 text-center space-y-2.5">
              <p class="text-base font-extrabold text-[#0052cc]">Tek üyelik, birden fazla ayrıcalık</p>
              <div class="rounded-lg bg-gradient-to-br from-[#0052cc] to-[#00A8E1] text-white p-4">
                <p class="text-lg font-extrabold">amazon prime</p>
                <p class="text-xs opacity-95 mt-1">Bedava ve hızlı kargo, Prime Video ve özel fırsatlar</p>
              </div>
              <NuxtLink to="/prime" class="block pt-1" @click="showPrimeMenu = false">
                <AtomsBaseButton variant="primary" size="sm" full-width>Prime'a şimdi katıl</AtomsBaseButton>
              </NuxtLink>
            </div>
          </div>
        </Transition>
      </div>

      <div class="flex items-center gap-0.5 lg:gap-1 overflow-x-auto no-scrollbar min-w-0 flex-1">
        <NuxtLink
          v-for="item in navLinks"
          :key="item.to"
          :to="item.to"
          class="shrink-0 px-2 py-1 rounded border border-transparent hover:border-white whitespace-nowrap transition-colors"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <div class="ml-auto hidden xl:flex shrink-0 pl-2">
        <NuxtLink
          to="/premium-beauty"
          class="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#d8a7b1] via-[#b85d43] to-[#c7511f] px-3 py-1 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all"
        >
          <span>Premium bakım ve kozmetik mağazası</span>
          <AtomsBaseIcon name="chevron-right" :size="13" />
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>
