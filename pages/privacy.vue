<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası (KVKK) — Amazon.com.tr Klon',
  description: 'Demo/LocalStorage ve Firebase veri saklama politikaları hakkında bilgilendirme.',
  ogTitle: 'Gizlilik Politikası (KVKK) — Amazon.com.tr Klon',
  ogDescription: 'Demo/LocalStorage ve Firebase veri saklama politikaları hakkında bilgilendirme.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <article class="rounded-xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-4 text-sm leading-relaxed">
      <h1 class="text-2xl font-extrabold">Gizlilik Politikası ve KVKK Aydınlatma Metni</h1>
      <p>Bu uygulama eğitim amaçlı bir e-ticaret ön yüz klonudur. Demo modunda girilen veriler yalnızca tarayıcınızın <code>localStorage</code> alanında tutulur ve üçüncü taraflarla paylaşılmaz.</p>
      <h2 class="text-base font-bold">Toplanan Veriler</h2>
      <p>Firebase yapılandırıldığında Authentication ve Cloud Firestore üzerinde yalnızca kullanıcı profili, sepet, favoriler, adresler, siparişler ve ürün değerlendirmeleri saklanır.</p>
      <h2 class="text-base font-bold">Güvenlik Notu</h2>
      <p>Lütfen demo ortamında gerçek kredi kartı numarası, kimlik numarası veya şifre kullanmayınız.</p>
    </article>
  </div>
</template>
