<script setup lang="ts">
const defaultFaqs = [
  { id: 'f1', category: 'Kargo', question: 'Ücretsiz kargo limiti ne kadardır?', answer: '350 TL ve üzeri siparişlerde standart kargo ücretsizdir. Prime üyeleri tüm siparişlerinde ücretsiz hızlı kargo hakkına sahiptir.' },
  { id: 'f2', category: 'İade', question: 'İade süresi kaç gündür?', answer: 'Teslimat tarihinden itibaren 30 gün içinde koşulsuz iade talebi oluşturabilirsiniz.' },
  { id: 'f3', category: 'Ödeme', question: 'Kupon kodlarını nerede kullanabilirim?', answer: 'Ödeme adımında AMAZON10 (%10 indirim) veya PRIME50 (50 TL indirim) kodlarını uygulayabilirsiniz.' },
  { id: 'f4', category: 'Hesap', question: 'Demo hesap bilgileri nelerdir?', answer: 'E-posta: demo@amazon.com.tr ve Şifre: password123 ile hemen giriş yapabilirsiniz.' },
  { id: 'f5', category: 'Güvenlik', question: 'Ödeme bilgilerim kaydediliyor mu?', answer: 'Hayır. Bu proje eğitim amaçlıdır, gerçek kart bilgisi girilmemeli ve gerçek tahsilat yapılmamaktadır.' },
  { id: 'f6', category: 'Teknik', question: 'Firebase bağlantısı olmadan çalışır mı?', answer: 'Evet. .env dosyası boş bırakıldığında uygulama otomatik olarak Demo/LocalStorage modunda sorunsuz çalışır.' }
]

const openId = ref<string | null>(defaultFaqs[0].id)

useSeoMeta({
  title: 'Sıkça Sorulan Sorular — Amazon.com.tr Klon',
  description: 'Kargo, iade, ödeme, demo hesap ve teknik altyapı hakkında sıkça sorulan sorular.',
  ogTitle: 'Sıkça Sorulan Sorular — Amazon.com.tr Klon',
  ogDescription: 'Kargo, iade, ödeme, demo hesap ve teknik altyapı hakkında sıkça sorulan sorular.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div class="rounded-xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-4">
      <h1 class="text-2xl font-extrabold">Sıkça Sorulan Sorular</h1>
      <div class="divide-y divide-gray-200 dark:divide-slate-700">
        <div v-for="faq in defaultFaqs" :key="faq.id" class="py-3">
          <button
            type="button"
            class="w-full flex items-center justify-between text-left font-bold text-sm hover:text-[#C7511F]"
            @click="openId = openId === faq.id ? null : faq.id"
          >
            <span>{{ faq.question }}</span>
            <AtomsBaseIcon name="chevron-down" :size="16" :class="openId === faq.id ? 'rotate-180 transition-transform' : 'transition-transform'" />
          </button>
          <p v-if="openId === faq.id" class="mt-2 text-sm text-[#565959] dark:text-slate-300 leading-relaxed">
            {{ faq.answer }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
