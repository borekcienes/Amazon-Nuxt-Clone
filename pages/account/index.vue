<script setup lang="ts">
import { useOrdersStore } from '~/stores/orders'
import { useFavoritesStore } from '~/stores/favorites'

definePageMeta({
  layout: 'account',
  middleware: ['auth']
})

const auth = useAuth()
const orders = useOrdersStore()
const fav = useFavoritesStore()
const toast = useToast()

const displayName = ref(auth.user.value?.displayName || '')
const phone = ref(auth.user.value?.phone || '')

async function saveProfile(): Promise<void> {
  await auth.updateUserProfile({ displayName: displayName.value.trim(), phone: phone.value.trim() })
  toast.show('Profil bilgileriniz güncellendi.', 'success')
}

useHead({ title: 'Hesabım — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-5">
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <NuxtLink to="/account/orders" class="rounded-lg bg-white dark:bg-slate-900 p-4 shadow-sm border border-gray-200 dark:border-slate-700 hover:border-[#FF9900]">
        <p class="text-xs text-[#565959] dark:text-slate-400">Siparişlerim</p>
        <p class="text-2xl font-extrabold mt-1">{{ orders.orderCount }}</p>
      </NuxtLink>
      <NuxtLink to="/account/addresses" class="rounded-lg bg-white dark:bg-slate-900 p-4 shadow-sm border border-gray-200 dark:border-slate-700 hover:border-[#FF9900]">
        <p class="text-xs text-[#565959] dark:text-slate-400">Kayıtlı Adreslerim</p>
        <p class="text-2xl font-extrabold mt-1">{{ auth.addresses.value.length }}</p>
      </NuxtLink>
      <NuxtLink to="/account/favorites" class="rounded-lg bg-white dark:bg-slate-900 p-4 shadow-sm border border-gray-200 dark:border-slate-700 hover:border-[#FF9900]">
        <p class="text-xs text-[#565959] dark:text-slate-400">Favori Ürünlerim</p>
        <p class="text-2xl font-extrabold mt-1">{{ fav.count }}</p>
      </NuxtLink>
    </div>

    <div class="rounded-lg bg-white dark:bg-slate-900 p-5 shadow-sm border border-gray-200 dark:border-slate-700">
      <h1 class="text-lg font-bold mb-4">Profil Bilgileri</h1>
      <form class="max-w-md space-y-3" @submit.prevent="saveProfile">
        <MoleculesFormField id="prof-name" v-model="displayName" label="Ad Soyad" required />
        <MoleculesFormField id="prof-phone" v-model="phone" label="Telefon" type="tel" />
        <div class="flex items-center gap-2 text-xs">
          <AtomsBaseBadge :variant="auth.user.value?.isPrime ? 'prime' : 'neutral'">
            {{ auth.user.value?.isPrime ? 'Prime Üyesi' : 'Standart Üye' }}
          </AtomsBaseBadge>
          <NuxtLink v-if="!auth.user.value?.isPrime" to="/prime" class="text-[#007185] dark:text-cyan-300 hover:underline">Prime'a geç →</NuxtLink>
        </div>
        <AtomsBaseButton type="submit" variant="primary" size="sm">Bilgileri Kaydet</AtomsBaseButton>
      </form>
    </div>
  </div>
</template>
