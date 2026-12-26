<script setup lang="ts">
const activeTopic = ref('Önerilen Konular')
const query = ref('')

const topics: Record<string, Array<{ title: string; desc: string }>> = {
  'Önerilen Konular': [
    { title: 'Amazon Prime Hakkında', desc: 'Ücretsiz hızlı kargo, Prime Video ve özel indirim ayrıcalıkları.' },
    { title: 'Kargomu Takip Etme', desc: 'Siparişlerim sayfasından anlık kargo ve teslimat durumunu görüntüleyin.' },
    { title: 'İade ve Para İadeleri', desc: 'Teslimattan sonra 30 gün içinde kolay iade talebi oluşturun.' },
    { title: 'Fatura Yazdırma', desc: 'Sipariş detay sayfasından dijital sipariş özetinize ulaşabilirsiniz.' }
  ],
  'Kargo ve Teslimat': [
    { title: 'Standart ve Ekspres Kargo', desc: '350 TL üzeri siparişlerde standart kargo ücretsizdir.' },
    { title: 'Prime Aynı Gün / Ertesi Gün', desc: 'Seçili şehirlerde Prime üyeleri için ertesi gün teslimat sunulur.' }
  ],
  'Hesap Yönetimi': [
    { title: 'Adreslerimi Yönet', desc: 'Varsayılan teslimat adresinizi Hesabım > Adreslerim bölümünden güncelleyin.' },
    { title: 'Şifre Sıfırlama', desc: 'Şifremi unuttum sayfasından demo sıfırlama talebi oluşturabilirsiniz.' }
  ],
  'İade ve Para İadeleri': [
    { title: '30 Gün Kolay İade', desc: 'Siparişlerim sayfasından "Hazırlanıyor" durumundaki siparişleri iptal edebilirsiniz.' }
  ]
}

const activeCards = computed(() => topics[activeTopic.value] ?? topics['Önerilen Konular'])

useSeoMeta({
  title: 'Müşteri Hizmetleri — Amazon.com.tr Klon',
  description: 'Kargo, iade, hesap yönetimi ve sıkça sorulan sorular yardım merkezi.',
  ogTitle: 'Müşteri Hizmetleri — Amazon.com.tr Klon',
  ogDescription: 'Kargo, iade, hesap yönetimi ve sıkça sorulan sorular yardım merkezi.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-[1000px] mx-auto px-3 sm:px-4 py-6 space-y-6">
    <div class="bg-[#007185] text-white py-8 px-4">
      <div class="max-w-[1200px] mx-auto space-y-4">
        <h1 class="text-2xl sm:text-3xl font-extrabold">Size nasıl yardımcı olabiliriz?</h1>
        <div class="max-w-xl flex gap-2">
          <AtomsBaseInput v-model="query" placeholder="Yardım kütüphanemizde arama yapın..." />
          <NuxtLink :to="query ? `/faq` : '/faq'">
            <AtomsBaseButton variant="primary">Ara</AtomsBaseButton>
          </NuxtLink>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <NuxtLink to="/account/orders" class="rounded-lg bg-white text-[#0F1111] p-3 text-xs font-bold hover:bg-cyan-50">
            Siparişim nerede?
          </NuxtLink>
          <NuxtLink to="/returns" class="rounded-lg bg-white text-[#0F1111] p-3 text-xs font-bold hover:bg-cyan-50">
            İadeleriniz
          </NuxtLink>
          <NuxtLink to="/account/addresses" class="rounded-lg bg-white text-[#0F1111] p-3 text-xs font-bold hover:bg-cyan-50">
            Adreslerim
          </NuxtLink>
          <NuxtLink to="/contact" class="rounded-lg bg-white text-[#0F1111] p-3 text-xs font-bold hover:bg-cyan-50">
            Bize Ulaşın
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="max-w-[1200px] mx-auto px-4 pb-8 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5">
      <aside class="rounded-lg bg-white dark:bg-slate-900 p-3 shadow-sm h-fit space-y-1">
        <button
          v-for="topic in Object.keys(topics)"
          :key="topic"
          type="button"
          class="w-full text-left px-3 py-2 rounded text-sm transition-colors"
          :class="activeTopic === topic ? 'bg-[#007185] text-white font-bold' : 'hover:bg-gray-100 dark:hover:bg-slate-800'"
          @click="activeTopic = topic"
        >
          {{ topic }}
        </button>
      </aside>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          v-for="card in activeCards"
          :key="card.title"
          class="rounded-lg bg-white dark:bg-slate-900 p-5 border border-gray-200 dark:border-slate-700 shadow-sm"
        >
          <h2 class="text-sm font-bold mb-1.5">{{ card.title }}</h2>
          <p class="text-xs text-[#565959] dark:text-slate-400 leading-relaxed">{{ card.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
