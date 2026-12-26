<script setup lang="ts">
const helpCards = [
  {
    title: 'Siparişleriniz',
    desc: 'Paketleri takip et. Siparişleri düzenle veya iptal et.',
    icon: 'package',
    to: '/account/orders',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  },
  {
    title: 'İadeler ve Para İadeleri',
    desc: 'Ürünleri iade edin veya değiştirin. Ürün iadesi posta etiketlerini yazdır.',
    icon: 'rotate-ccw',
    to: '/returns',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  },
  {
    title: 'Ödeme Seçenekleri',
    desc: 'Ödeme yöntemi ekleyin veya yöntemleri düzenleyin. Süresi dolmuş kartı değiştirin.',
    icon: 'credit-card',
    to: '/account/addresses',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  },
  {
    title: "Prime'ı Yönet",
    desc: 'Prime avantajları hakkında bilgi al. Prime üyeliğini iptal et.',
    icon: 'truck',
    to: '/prime',
    bg: 'bg-[#EBF4FF] text-[#00A8E1]'
  },
  {
    title: 'Hesabım',
    desc: 'Hesap tercihlerinizi yönetin. Oturum açma bilgilerini güncelle.',
    icon: 'user',
    to: '/account',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  },
  {
    title: 'Şüpheli Bir Durumu Bildirin',
    desc: 'Dolandırıcılık araması, SMS veya Kimlik Avı E-postası.',
    icon: 'shield',
    to: '/contact',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  },
  {
    title: 'Hediye Kartları ve Hesaba Para Yükleme',
    desc: 'Bakiye ekleyin veya hediye kartı kodunuzu kullanın.',
    icon: 'gift',
    to: '/gift-cards',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  },
  {
    title: 'Bize Ulaşın',
    desc: 'Destek ekibimizle iletişime geçin veya SSS bölümünü inceleyin.',
    icon: 'help',
    to: '/contact',
    bg: 'bg-[#E6F4F6] text-[#007185]'
  }
]

useSeoMeta({
  title: 'Müşteri Hizmetleri — Amazon.com.tr Klon',
  description: 'Sipariş takibi, iade işlemleri, ödeme seçenekleri ve Amazon.com.tr destek merkezi.',
  ogTitle: 'Müşteri Hizmetleri — Amazon.com.tr Klon',
  ogDescription: 'Sipariş takibi, iade işlemleri, ödeme seçenekleri ve Amazon.com.tr destek merkezi.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full bg-white dark:bg-slate-950 min-h-[75vh]">
    <!-- Top Notices & Greeting (boxed centered like official screenshot) -->
    <div class="max-w-[1000px] mx-auto px-3 sm:px-4 pt-5 pb-6 space-y-4">
      <div class="rounded-md border border-[#E6A23C] border-l-[6px] bg-white dark:bg-slate-900 px-4 py-3 text-xs sm:text-[13px] text-[#0F1111] dark:text-slate-100 leading-relaxed flex items-start gap-2.5">
        <span class="text-[#E67A00] font-extrabold text-sm shrink-0 mt-0.5" aria-hidden="true">⚠</span>
        <p>
          Hesabınıza giriş yaparak siparişlerinizi kolayca inceleyebilir, kargo takibi ve iade işlemlerinizi hızlıca yapabilirsiniz.
          Daha fazla yardım için Müşteri Hizmetleri ekibimizle iletişime geçebilirsiniz.
        </p>
      </div>

      <div class="rounded-md border border-[#E6A23C] border-l-[6px] bg-white dark:bg-slate-900 px-4 py-3.5 text-xs sm:text-[13px] text-[#0F1111] dark:text-slate-100 leading-relaxed flex items-start gap-2.5">
        <span class="text-[#E67A00] font-extrabold text-sm shrink-0 mt-0.5" aria-hidden="true">⚠</span>
        <div class="space-y-2">
          <p>
            7 Ocak 2026 tarihli Resmî Gazete'de yayımlanan Cumhurbaşkanı Kararı uyarınca, 6 Şubat 2026 tarihinden itibaren yurtdışından gerçek kişiler adına posta veya hızlı kargo yoluyla gelen bazı gönderiler bakımından basitleştirilmiş gümrük beyannamesi uygulamasında değişikliğe gidilmiştir.
          </p>
          <p>
            Bu kapsamda, daha önce 30 €'ya kadar ticari miktar ve mahiyet arz etmeyen eşya için uygulanabilen basitleştirilmiş gümrük beyannamesi usulü kaldırılmış ve söz konusu eşyaların genel hükümler çerçevesinde normal ithalat prosedürlerine tabi olması öngörülmüştür. Bununla birlikte, kitap ve benzeri basılı yayınlar, ticari miktar arz etmemeleri ve gönderi değerinin ilgili mevzuatta öngörülen 1.500 € sınırını aşmaması kaydıyla, basitleştirilmiş gümrük prosedürleri kapsamında işlem görmeye devam edecektir.
          </p>
          <p>
            Gümrük işlemlerindeki değişiklik sebebiyle teslim edilemeyen siparişleriniz olması halinde, iade sürecine ilişkin destek almak için Müşteri Hizmetleri ekibimizle iletişime geçebilirsiniz.
          </p>
        </div>
      </div>

      <h1 class="text-2xl sm:text-[28px] font-bold text-[#0F1111] dark:text-white pt-4">
        Merhaba. Size nasıl yardımcı olabiliriz?
      </h1>
    </div>

    <!-- Full-width divider line -->
    <div class="w-full border-t border-gray-200 dark:border-slate-800" />

    <!-- Help Cards Grid (centered 3-column layout matching official screenshot) -->
    <div class="max-w-[1000px] mx-auto px-3 sm:px-4 py-6">
      <h2 class="text-lg sm:text-[21px] font-bold text-[#0F1111] dark:text-white mb-4">
        Burada yapabileceğiniz bazı şeyler
      </h2>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <NuxtLink
          v-for="card in helpCards"
          :key="card.title"
          :to="card.to"
          class="rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-start gap-3.5 hover:bg-[#F7FAFA] dark:hover:bg-slate-800 transition-colors card-lift"
        >
          <div class="h-12 w-12 rounded-full shrink-0 flex items-center justify-center" :class="card.bg">
            <AtomsBaseIcon :name="card.icon" :size="24" />
          </div>
          <div class="min-w-0">
            <p class="text-[15px] font-bold text-[#0F1111] dark:text-white leading-snug">{{ card.title }}</p>
            <p class="text-xs text-[#565959] dark:text-slate-400 mt-1 leading-relaxed">{{ card.desc }}</p>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
