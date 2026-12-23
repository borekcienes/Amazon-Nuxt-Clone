<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const prompt = ref('')
const messages = ref<Array<{ role: 'bot' | 'user'; text: string; link?: string }>>([
  {
    role: 'bot',
    text: 'Merhaba! Size uygun ürünleri bulmak, fırsatları karşılaştırmak veya hediye önermek için buradayım.'
  }
])

const quickPrompts = [
  { label: 'Çok satan kulaklıklar', query: 'kulaklık' },
  { label: 'Peşin fiyatına 9 taksit', query: 'bilgisayar' },
  { label: 'Günlük ihtiyaç fırsatları', query: 'kahve' },
  { label: 'Yılın son indirimleri', query: 'akıllı' }
]

function ask(text: string): void {
  const q = text.trim()
  if (!q) return
  messages.value.push({ role: 'user', text: q })
  messages.value.push({
    role: 'bot',
    text: `"${q}" için öne çıkan ürünleri arama sonuçlarında listeledim.`,
    link: `/search?q=${encodeURIComponent(q)}`
  })
  prompt.value = ''
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-left">
    <div v-if="ui.isAlexaOpen" class="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Alexa ile alışveriş">
      <div class="absolute inset-0 bg-black/45" @click="ui.isAlexaOpen = false" />
      <aside class="relative w-80 max-w-[90vw] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col">
        <div class="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#0052cc] to-[#00A8E1] text-white">
          <div class="flex items-center gap-2 font-bold text-sm">
            <AtomsBaseIcon name="sparkles" :size="18" />
            <span>alexa ile alışveriş</span>
          </div>
          <button type="button" aria-label="Kapat" @click="ui.isAlexaOpen = false">
            <AtomsBaseIcon name="close" :size="18" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
          <div
            v-for="(msg, idx) in messages"
            :key="idx"
            class="rounded-xl px-3 py-2.5 text-xs leading-relaxed"
            :class="
              msg.role === 'user'
                ? 'bg-[#007185] text-white ml-8'
                : 'bg-[#F0F2F2] dark:bg-slate-800 text-[#0F1111] dark:text-slate-100 mr-6'
            "
          >
            <p>{{ msg.text }}</p>
            <NuxtLink
              v-if="msg.link"
              :to="msg.link"
              class="inline-block mt-1.5 font-bold text-[#007185] dark:text-cyan-300 underline"
              @click="ui.isAlexaOpen = false"
            >
              Sonuçları Gör →
            </NuxtLink>
          </div>

          <div class="pt-2">
            <p class="text-[11px] font-bold text-[#565959] dark:text-slate-400 mb-2">Hızlı öneriler</p>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="qp in quickPrompts"
                :key="qp.label"
                type="button"
                class="rounded-full border border-[#D5D9D9] dark:border-slate-600 px-2.5 py-1 text-[11px] hover:bg-gray-100 dark:hover:bg-slate-800"
                @click="ask(qp.query)"
              >
                {{ qp.label }}
              </button>
            </div>
          </div>
        </div>

        <form class="p-3 border-t border-gray-200 dark:border-slate-700 flex gap-2" @submit.prevent="ask(prompt)">
          <AtomsBaseInput v-model="prompt" placeholder="Alışverişle ilgili soru sorun" />
          <AtomsBaseButton type="submit" variant="primary" size="sm">Sor</AtomsBaseButton>
        </form>
      </aside>
    </div>
    </Transition>
  </Teleport>
</template>
