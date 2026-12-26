<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const auth = useAuth()
const ui = useUiStore()

async function activatePrime(): Promise<void> {
  if (!auth.isAuthenticated.value) {
    void navigateTo('/auth/login?redirect=/prime')
    return
  }
  await auth.updateUserProfile({ isPrime: true })
  ui.showToast('Prime üyeliğiniz (demo) aktif edildi!', 'success')
}

const perks = [
  { title: 'Ücretsiz ve Hızlı Kargo', desc: 'Minimum sepet tutarı olmadan aynı gün ve ertesi gün teslimat.' },
  { title: 'Prime Video', desc: 'Ödüllü dizi ve filmlere reklamsız erişim.' },
  { title: 'Prime Gaming', desc: 'Her ay ücretsiz oyunlar ve oyun içi içerikler.' },
  { title: 'Prime\'a Özel Fırsatlar', desc: 'İndirim dönemlerinde erken erişim ve özel kuponlar.' }
]

useSeoMeta({
  title: 'Amazon Prime — Amazon.com.tr Klon',
  description: 'Ücretsiz hızlı kargo, Prime Video, Prime Gaming ve Prime üyelerine özel fırsatlar.',
  ogTitle: 'Amazon Prime — Amazon.com.tr Klon',
  ogDescription: 'Ücretsiz hızlı kargo, Prime Video, Prime Gaming ve Prime üyelerine özel fırsatlar.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-[1200px] mx-auto px-3 sm:px-4 py-6 space-y-6">
    <div class="rounded-2xl bg-gradient-to-r from-[#003b8e] to-[#00A8E1] text-white p-8 sm:p-12 shadow-lg text-center space-y-4">
      <p class="text-sm font-bold uppercase tracking-widest opacity-90">amazon prime</p>
      <h1 class="text-3xl sm:text-4xl font-extrabold">Tek üyelik, birden fazla ayrıcalık</h1>
      <p class="max-w-xl mx-auto text-sm sm:text-base opacity-95">
        Hızlı teslimat, eğlence ve özel fırsatlar tek çatı altında. İlk 30 gün ücretsiz deneyin.
      </p>
      <div class="pt-2">
        <AtomsBaseButton v-if="auth.user.value?.isPrime" variant="outline" size="lg" disabled>
          ✓ Prime Üyeliğiniz Aktif
        </AtomsBaseButton>
        <AtomsBaseButton v-else variant="primary" size="lg" @click="activatePrime">
          30 Gün Ücretsiz Dene
        </AtomsBaseButton>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="perk in perks" :key="perk.title" class="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-gray-200 dark:border-slate-700">
        <h2 class="text-base font-bold text-[#007185] dark:text-cyan-300">{{ perk.title }}</h2>
        <p class="text-sm text-[#565959] dark:text-slate-300 mt-1.5">{{ perk.desc }}</p>
      </div>
    </div>
  </div>
</template>
