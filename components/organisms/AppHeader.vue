<script setup lang="ts">
import type { SearchSuggestion } from '~/types'
import { useUiStore } from '~/stores/ui'
import { useFavoritesStore } from '~/stores/favorites'

const ui = useUiStore()
const auth = useAuth()
const cart = useCart()
const fav = useFavoritesStore()
const { categories, fetchCategories, getSuggestions } = useProducts()
const router = useRouter()

const query = ref('')
const selectedCategory = ref('')
const suggestions = ref<SearchSuggestion[]>([])
const showSuggestions = ref(false)
const showAccountMenu = ref(false)
const debouncedQuery = useDebounce(query, 250)

onMounted(() => {
  void fetchCategories()
})

watch(debouncedQuery, async (val) => {
  if (val.trim().length >= 2) {
    suggestions.value = await getSuggestions(val)
  } else {
    suggestions.value = []
  }
})

function onSubmit(): void {
  showSuggestions.value = false
  const q = query.value.trim()
  const path = selectedCategory.value ? `/category/${selectedCategory.value}` : '/search'
  void router.push({ path, query: q ? { q } : undefined })
}

function onSelectSuggestion(item: SearchSuggestion): void {
  showSuggestions.value = false
  query.value = item.text
  void router.push(item.link)
}

function onBlur(): void {
  if (import.meta.client) {
    window.setTimeout(() => {
      showSuggestions.value = false
    }, 150)
  }
}

async function logout(): Promise<void> {
  showAccountMenu.value = false
  await auth.logout()
  void router.push('/')
}
</script>

<template>
  <header class="bg-[#131921] text-white sticky top-0 z-40">
    <div class="w-full px-3 sm:px-4 lg:px-5 py-2 flex items-center gap-2 sm:gap-3">
      <button
        type="button"
        aria-label="Menüyü aç"
        class="lg:hidden p-1.5 rounded border border-transparent hover:border-white"
        @click="ui.isMobileMenuOpen = true"
      >
        <AtomsBaseIcon name="menu" :size="22" />
      </button>

      <NuxtLink to="/" class="shrink-0 flex flex-col leading-none px-2 py-1 rounded border border-transparent hover:border-white">
        <span class="text-lg sm:text-xl font-extrabold tracking-tight">
          amazon<span class="text-xs font-normal">.com.tr</span>
        </span>
        <span class="text-[11px] font-bold text-[#00A8E1] -mt-0.5 self-end tracking-tight">prime</span>
      </NuxtLink>

      <button
        type="button"
        class="hidden md:flex items-center gap-1 shrink-0 px-2 py-1 rounded border border-transparent hover:border-white text-left"
        @click="ui.isLocationModalOpen = true"
      >
        <AtomsBaseIcon name="pin" :size="16" class="text-white mt-2" />
        <span class="flex flex-col leading-tight">
          <span class="text-[11px] text-gray-300">{{ ui.deliveryLabel }}</span>
          <span class="text-xs font-bold">{{ ui.deliveryCity }} {{ ui.deliveryPostalCode }}</span>
        </span>
      </button>

      <div class="flex-1 min-w-0">
        <MoleculesSearchBar
          v-model="query"
          v-model:category="selectedCategory"
          :categories="categories"
          :suggestions="suggestions"
          :show-suggestions="showSuggestions"
          @submit="onSubmit"
          @focus="showSuggestions = true"
          @blur="onBlur"
          @select-suggestion="onSelectSuggestion"
        />
      </div>

      <button
        type="button"
        :aria-label="ui.darkMode ? 'Açık temaya geç' : 'Koyu temaya geç'"
        class="hidden sm:flex p-2 rounded border border-transparent hover:border-white"
        @click="ui.toggleDarkMode()"
      >
        <AtomsBaseIcon :name="ui.darkMode ? 'sun' : 'moon'" :size="18" />
      </button>

      <!-- Account & Lists with Hover Dropdown -->
      <div
        class="relative hidden sm:block shrink-0"
        @mouseenter="showAccountMenu = true"
        @mouseleave="showAccountMenu = false"
      >
        <NuxtLink
          v-if="auth.isAuthenticated.value"
          to="/account"
          class="flex flex-col leading-tight px-2 py-1 rounded border border-transparent hover:border-white"
        >
          <span class="text-[11px] text-gray-200 truncate max-w-[115px]">
            Merhaba, {{ auth.user.value?.displayName.split(' ')[0] }}
          </span>
          <span class="text-xs font-bold flex items-center gap-0.5">
            Hesap ve Listeler
            <AtomsBaseIcon name="chevron-down" :size="12" />
          </span>
        </NuxtLink>
        <button
          v-else
          type="button"
          class="flex flex-col leading-tight px-2 py-1 rounded border border-transparent hover:border-white text-left"
          @click="ui.isLoginModalOpen = true"
        >
          <span class="text-[11px] text-gray-200 truncate max-w-[115px]">Merhaba, giriş yapın</span>
          <span class="text-xs font-bold flex items-center gap-0.5">
            Hesap ve Listeler
            <AtomsBaseIcon name="chevron-down" :size="12" />
          </span>
        </button>

        <Transition name="dropdown-pop">
        <div
          v-if="showAccountMenu"
          class="absolute right-0 top-full pt-1 z-50 w-72 sm:w-[340px]"
        >
          <div class="rounded-md border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F1111] dark:text-slate-100 shadow-2xl p-4">
            <div v-if="!auth.isAuthenticated.value" class="text-center pb-3 mb-3 border-b border-gray-200 dark:border-slate-700">
              <AtomsBaseButton variant="primary" size="sm" full-width @click="showAccountMenu = false; ui.isLoginModalOpen = true">
                Giriş yap
              </AtomsBaseButton>
              <p class="text-[11px] mt-1.5 text-[#565959] dark:text-slate-400">
                Yeni müşteri misiniz?
                <NuxtLink to="/auth/register" class="text-[#007185] dark:text-cyan-300 hover:underline" @click="showAccountMenu = false">Üye olun</NuxtLink>
              </p>
            </div>
            <div class="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p class="font-bold text-sm mb-2">Listelerim</p>
                <ul class="space-y-1.5 text-[#565959] dark:text-slate-300">
                  <li><NuxtLink to="/account/favorites" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Alışveriş Listesi</NuxtLink></li>
                  <li><NuxtLink to="/history" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Gözatma Geçmişi</NuxtLink></li>
                  <li><NuxtLink to="/gift-cards" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Hediye Kartları</NuxtLink></li>
                </ul>
              </div>
              <div class="border-l border-gray-200 dark:border-slate-700 pl-4">
                <p class="font-bold text-sm mb-2">Hesabım</p>
                <ul class="space-y-1.5 text-[#565959] dark:text-slate-300">
                  <li><NuxtLink to="/account" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Hesabım</NuxtLink></li>
                  <li><NuxtLink to="/account/orders" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Siparişlerim</NuxtLink></li>
                  <li><NuxtLink to="/account/addresses" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Adreslerim</NuxtLink></li>
                  <li><NuxtLink to="/account/reviews" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Değerlendirmelerim</NuxtLink></li>
                  <li><NuxtLink to="/prime" class="hover:text-[#C7511F] hover:underline" @click="showAccountMenu = false">Prime Üyeliğim</NuxtLink></li>
                  <li v-if="auth.isAuthenticated.value">
                    <button type="button" class="text-[#CC0C39] hover:underline font-semibold" @click="logout">Çıkış Yap</button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        </Transition>
      </div>

      <NuxtLink
        to="/account/orders"
        class="hidden lg:flex flex-col leading-tight shrink-0 px-2 py-1 rounded border border-transparent hover:border-white"
      >
        <span class="text-[11px] text-gray-200">İadeler</span>
        <span class="text-xs font-bold">ve Siparişler</span>
      </NuxtLink>

      <NuxtLink
        to="/account/favorites"
        aria-label="Favorilerim"
        class="hidden md:flex relative items-center p-2 rounded border border-transparent hover:border-white"
      >
        <AtomsBaseIcon name="heart" :size="20" />
        <span
          v-if="fav.count > 0"
          class="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-[#FF9900] text-[#131921] text-[10px] font-bold flex items-center justify-center px-1"
        >
          {{ fav.count }}
        </span>
      </NuxtLink>

      <NuxtLink
        to="/cart"
        class="shrink-0 flex items-end gap-1 px-2 py-1 rounded border border-transparent hover:border-white"
      >
        <div class="relative">
          <AtomsBaseIcon name="cart" :size="26" />
          <span class="absolute -top-1.5 left-1/2 -translate-x-1/2 text-xs font-extrabold text-[#FF9900]">
            {{ cart.totalQuantity.value }}
          </span>
        </div>
        <span class="hidden sm:inline text-xs font-bold mb-0.5">Alışveriş Sepeti</span>
      </NuxtLink>
    </div>
  </header>
</template>
