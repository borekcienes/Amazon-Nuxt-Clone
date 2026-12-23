<script setup lang="ts">
import { useUiStore } from '~/stores/ui'
const ui = useUiStore()
const auth = useAuth()
function scrollToTop(): void {
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const columns = [
  {
    title: 'Hakkımızda',
    links: [
      { label: 'Amazon.com.tr Klon Hakkında', to: '/about' },
      { label: 'Prime Ayrıcalıkları', to: '/prime' },
      { label: 'Günün Fırsatları', to: '/deals' },
      { label: 'Çok Satanlar', to: '/bestsellers' }
    ]
  },
  {
    title: 'Müşteri Hizmetleri',
    links: [
      { label: 'Sıkça Sorulan Sorular', to: '/faq' },
      { label: 'İade ve Değişim Koşulları', to: '/returns' },
      { label: 'İletişim Formu', to: '/contact' },
      { label: 'Siparişlerim', to: '/account/orders' }
    ]
  },
  {
    title: 'Hesabım',
    links: [
      { label: 'Profil Bilgileri', to: '/account' },
      { label: 'Adreslerim', to: '/account/addresses' },
      { label: 'Favorilerim', to: '/account/favorites' },
      { label: 'Değerlendirmelerim', to: '/account/reviews' }
    ]
  },
  {
    title: 'Yasal & Bilgilendirme',
    links: [
      { label: 'Gizlilik Politikası (KVKK)', to: '/privacy' },
      { label: 'Kullanım Koşulları', to: '/terms' },
      { label: 'Alışveriş Sepeti', to: '/cart' },
      { label: 'Üye Ol', to: '/auth/register' }
    ]
  }
]
</script>

<template>
  <footer class="mt-10 text-white">
    <!-- Kişiye özel öneriler barı (canlı sitedeki gibi) -->
    <div v-if="!auth.isAuthenticated.value" class="bg-white dark:bg-slate-900 border-t border-b border-gray-200 dark:border-slate-700 py-6 text-center text-[#0F1111] dark:text-slate-100">
      <p class="text-sm font-bold mb-2">Kişiye özel önerileri görün</p>
      <AtomsBaseButton variant="primary" size="sm" class="px-10" @click="ui.isLoginModalOpen = true">
        Giriş yap
      </AtomsBaseButton>
      <p class="text-[11px] text-[#565959] dark:text-slate-400 mt-1.5">
        Yeni müşteri misiniz?
        <NuxtLink to="/auth/register" class="text-[#007185] dark:text-cyan-300 hover:underline">Üye olun.</NuxtLink>
      </p>
    </div>
    <button
      type="button"
      class="w-full bg-[#37475A] hover:bg-[#485769] py-3 text-xs font-semibold transition-colors"
      @click="scrollToTop"
    >
      Başa dön
    </button>

    <div class="bg-[#232F3E] py-10 px-4">
      <div class="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div v-for="col in columns" :key="col.title">
          <h3 class="text-sm font-bold mb-3">{{ col.title }}</h3>
          <ul class="space-y-2 text-xs text-gray-300">
            <li v-for="link in col.links" :key="link.to">
              <NuxtLink :to="link.to" class="hover:underline">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="bg-[#131A22] py-6 px-4 text-center text-xs text-gray-400">
      <p class="font-bold text-white text-sm mb-1">
        amazon<span class="font-normal text-xs">.com.tr</span>
        <span class="ml-2 text-[#00A8E1] text-xs">Eğitim Amaçlı Klon Projesi</span>
      </p>
      <p>
        Bu uygulama Web Programlama dersi için hazırlanmış olup ticari amaç taşımamaktadır. Tüm ürünler, markalar ve fiyatlar sentetik örnek veridir.
      </p>
    </div>
  </footer>
</template>
