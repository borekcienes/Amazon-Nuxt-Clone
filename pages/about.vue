<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda — Amazon.com.tr Klon',
  description: 'Web Programlama dersi için Nuxt 3, Vue 3, TypeScript ve Atomic Design ile geliştirilen eğitim amaçlı e-ticaret klonu.',
  ogTitle: 'Hakkımızda — Amazon.com.tr Klon',
  ogDescription: 'Web Programlama dersi için Nuxt 3, Vue 3, TypeScript ve Atomic Design ile geliştirilen eğitim amaçlı e-ticaret klonu.',
  ogType: 'website'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div class="rounded-xl bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-4">
      <h1 class="text-2xl font-extrabold">Amazon.com.tr E-Ticaret Klonu Hakkında</h1>
      <p class="text-sm leading-relaxed text-[#565959] dark:text-slate-300">
        Bu uygulama, Web Programlama dersi dönem projesi kapsamında <strong>eğitim amaçlı</strong> geliştirilmiştir. Nuxt 3, Vue 3 Composition API, TypeScript (strict), Pinia, Atomic Design mimarisi, yerel Express 4 REST API ve Firebase (Authentication & Cloud Firestore) teknolojileri kullanılmıştır.
      </p>
      <p class="text-sm leading-relaxed text-[#565959] dark:text-slate-300">
        Projede yer alan tüm ürünler, markalar, kampanyalar, fiyatlar ve müşteri yorumları sentetik örnek verilerden oluşmaktadır. Gerçek bir ödeme veya sipariş işlemi gerçekleştirilmez.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div class="rounded-lg bg-[#F7F8F8] dark:bg-slate-800 p-4">
          <p class="text-xl font-extrabold text-[#007185] dark:text-cyan-300">106+</p>
          <p class="text-xs text-[#565959] dark:text-slate-400">Örnek Ürün</p>
        </div>
        <div class="rounded-lg bg-[#F7F8F8] dark:bg-slate-800 p-4">
          <p class="text-xl font-extrabold text-[#007185] dark:text-cyan-300">27</p>
          <p class="text-xs text-[#565959] dark:text-slate-400">Farklı Sayfa (SSR/SSG/CSR)</p>
        </div>
        <div class="rounded-lg bg-[#F7F8F8] dark:bg-slate-800 p-4">
          <p class="text-xl font-extrabold text-[#007185] dark:text-cyan-300">15</p>
          <p class="text-xs text-[#565959] dark:text-slate-400">Express API Uç Noktası</p>
        </div>
      </div>
    </div>
  </div>
</template>
