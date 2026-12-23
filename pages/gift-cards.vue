<script setup lang="ts">
const toast = useToast()
const amounts = [100, 250, 500, 1000, 2500]
const selectedAmount = ref(500)
const designs = [
  { id: 'gc-1', title: 'Amazon Klasik', bg: 'from-[#131921] to-[#232F3E]' },
  { id: 'gc-2', title: 'Doğum Günün Kutlu Olsun', bg: 'from-[#db2777] to-[#f43f5e]' },
  { id: 'gc-3', title: 'Teşekkür Ederim', bg: 'from-[#0052cc] to-[#00A8E1]' },
  { id: 'gc-4', title: 'Yeni Yıl Özel', bg: 'from-[#065f46] to-[#10b981]' }
]

function buyGiftCard(title: string): void {
  toast.show(`${title} (${selectedAmount.value} TL) demo hediye kartı hazırlandı!`, 'success')
}

useSeoMeta({
  title: 'Hediye Kartları — Amazon.com.tr Klon',
  description: 'Doğum günü, yeni yıl ve özel günler için dijital Amazon e-hediye kartları.',
  ogTitle: 'Hediye Kartları — Amazon.com.tr Klon',
  ogDescription: 'Doğum günü, yeni yıl ve özel günler için dijital Amazon e-hediye kartları.',
  ogType: 'website'
})
</script>

<template>
  <div class="w-full px-3 sm:px-4 lg:px-5 py-6 space-y-6">
    <div class="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
      <h1 class="text-2xl font-extrabold">E-Hediye Kartları</h1>
      <p class="text-sm text-[#565959] dark:text-slate-400">Sevdiklerinize anında gönderilebilen dijital hediye kartı tutarı seçin.</p>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="amt in amounts"
          :key="amt"
          type="button"
          class="rounded-full border px-4 py-1.5 text-sm font-bold transition-colors"
          :class="selectedAmount === amt ? 'border-[#007185] bg-[#E7F4F5] text-[#007185]' : 'border-[#D5D9D9] dark:border-slate-600'"
          @click="selectedAmount = amt"
        >
          {{ amt }} TL
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <article
        v-for="d in designs"
        :key="d.id"
        class="rounded-xl bg-white dark:bg-slate-900 p-4 border border-gray-200 dark:border-slate-700 shadow-sm flex flex-col gap-3"
      >
        <div class="h-40 rounded-lg bg-gradient-to-br text-white p-4 flex flex-col justify-between" :class="d.bg">
          <span class="font-extrabold text-lg">amazon</span>
          <span class="text-xs opacity-90">{{ d.title }}</span>
        </div>
        <div class="flex items-center justify-between text-sm font-bold">
          <span>{{ d.title }}</span>
          <span>{{ selectedAmount }} TL</span>
        </div>
        <AtomsBaseButton variant="primary" size="sm" full-width @click="buyGiftCard(d.title)">
          Seç (Demo)
        </AtomsBaseButton>
      </article>
    </div>
  </div>
</template>
