<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const city = ref(ui.deliveryCity)
const postalCode = ref(ui.deliveryPostalCode)

const quickCities = [
  { city: 'Kocaeli', postal: '41050' },
  { city: 'İstanbul', postal: '34000' },
  { city: 'Ankara', postal: '06100' },
  { city: 'İzmir', postal: '35000' },
  { city: 'Bursa', postal: '16000' }
]

function onSave(): void {
  if (!city.value.trim()) return
  ui.setLocation(city.value.trim(), postalCode.value.trim() || '41050')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-pop">
    <div v-if="ui.isLocationModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="ui.isLocationModalOpen = false" />
      <div class="modal-panel relative w-full max-w-md rounded-lg bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between px-5 py-3 bg-[#F0F2F2] dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
          <h2 class="text-sm font-bold text-[#0F1111] dark:text-slate-100">Konumunuzu seçin</h2>
          <button type="button" aria-label="Kapat" @click="ui.isLocationModalOpen = false">
            <AtomsBaseIcon name="close" :size="18" />
          </button>
        </div>
        <div class="p-5 space-y-4">
          <p class="text-xs text-[#565959] dark:text-slate-400">
            Teslimat seçenekleri ve tahmini teslimat hızı seçtiğiniz konuma göre değişebilir.
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="item in quickCities"
              :key="item.city"
              type="button"
              class="rounded-full border border-[#D5D9D9] dark:border-slate-600 px-3 py-1 text-xs hover:bg-gray-100 dark:hover:bg-slate-800"
              @click="ui.setLocation(item.city, item.postal)"
            >
              {{ item.city }}
            </button>
          </div>
          <MoleculesFormField id="loc-city" v-model="city" label="Şehir" placeholder="Örn: Kocaeli" />
          <MoleculesFormField id="loc-postal" v-model="postalCode" label="Posta Kodu" placeholder="Örn: 41050" />
          <AtomsBaseButton variant="primary" full-width @click="onSave">Uygula</AtomsBaseButton>
        </div>
      </div>
    </div>
    </Transition>
  </Teleport>
</template>
