<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const auth = useAuth()
const toast = useToast()

const modalOpen = ref(false)
const editing = ref<Address | null>(null)

function openNew(): void {
  editing.value = null
  modalOpen.value = true
}

function openEdit(addr: Address): void {
  editing.value = addr
  modalOpen.value = true
}

async function handleSave(payload: Omit<Address, 'id' | 'userId'> & { id?: string }): Promise<void> {
  await auth.saveAddress(payload)
  modalOpen.value = false
  toast.show('Adres kaydedildi.', 'success')
}

async function handleDelete(id: string): Promise<void> {
  await auth.deleteAddress(id)
  toast.show('Adres silindi.', 'info')
}

useHead({ title: 'Adreslerim — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h1 class="text-xl font-bold">Adreslerim</h1>
      <AtomsBaseButton variant="primary" size="sm" @click="openNew">+ Yeni Adres Ekle</AtomsBaseButton>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <article
        v-for="addr in auth.addresses.value"
        :key="addr.id"
        class="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-sm flex flex-col justify-between gap-3"
      >
        <div class="text-sm space-y-1">
          <div class="flex items-center gap-2">
            <span class="font-bold">{{ addr.label }}</span>
            <AtomsBaseBadge v-if="addr.isDefault" variant="success">Varsayılan</AtomsBaseBadge>
          </div>
          <p class="font-medium">{{ addr.fullName }}</p>
          <p class="text-[#565959] dark:text-slate-400">{{ addr.streetAddress }}</p>
          <p class="text-[#565959] dark:text-slate-400">{{ addr.district }} / {{ addr.city }} {{ addr.postalCode }}</p>
          <p class="text-xs text-[#565959] dark:text-slate-400">{{ addr.phone }}</p>
        </div>
        <div class="flex gap-3 text-xs pt-2 border-t border-gray-100 dark:border-slate-800">
          <button type="button" class="text-[#007185] dark:text-cyan-300 hover:underline" @click="openEdit(addr)">Düzenle</button>
          <button type="button" class="text-[#CC0C39] hover:underline" @click="handleDelete(addr.id)">Sil</button>
        </div>
      </article>
    </div>

    <OrganismsAddressModal :open="modalOpen" :editing="editing" @close="modalOpen = false" @save="handleSave" />
  </div>
</template>
