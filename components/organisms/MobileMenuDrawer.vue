<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const auth = useAuth()

const showAllCategories = ref(false)
const showAllPrograms = ref(false)

const primaryCategories = [
  { label: 'Ayakkabı', to: '/category/moda' },
  { label: 'Bahçe', to: '/category/ev-yasam' },
  { label: 'Bebek', to: '/category/oyuncak' },
  { label: 'Bilgisayar', to: '/category/bilgisayar' }
]

const extraCategories = [
  { label: 'Elektronik', to: '/category/elektronik' },
  { label: 'Ev ve Yaşam', to: '/category/ev-yasam' },
  { label: 'Kitap', to: '/category/kitap' },
  { label: 'Kozmetik ve Bakım', to: '/premium-beauty' },
  { label: 'Moda', to: '/category/moda' },
  { label: 'Mutfak', to: '/category/mutfak' },
  { label: 'Spor ve Outdoor', to: '/category/spor' },
  { label: 'Telefon', to: '/category/telefon' }
]

const primaryPrograms = [
  { label: 'Günlük İhtiyaçlar', to: '/essentials', arrow: false },
  { label: 'Prime Video', to: '/prime', arrow: false },
  { label: 'Satış Yap', to: '/about', arrow: false },
  { label: 'Bizimle Para Kazanın', to: '/about', arrow: true }
]

const extraPrograms = [
  { label: 'Günün Fırsatları', to: '/deals', arrow: false },
  { label: 'Hediye Kartları', to: '/gift-cards', arrow: false },
  { label: 'Gözatma Geçmişi', to: '/history', arrow: false }
]

function close(): void {
  ui.isMobileMenuOpen = false
}
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-left">
      <div v-if="ui.isMobileMenuOpen" class="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Ana menü">
        <div class="absolute inset-0 bg-black/60" @click="close" />
        <aside class="relative w-80 sm:w-[365px] max-w-[88vw] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col overflow-y-auto text-[#111111] dark:text-slate-100">
          <!-- Header -->
          <div class="bg-[#232F3E] text-white px-6 py-3.5 flex items-center justify-between shrink-0">
            <NuxtLink
              :to="auth.isAuthenticated.value ? '/account' : '/auth/login'"
              class="flex items-center gap-2.5 text-[18px] font-bold"
              @click="close"
            >
              <span class="h-7 w-7 rounded-full bg-white text-[#232F3E] flex items-center justify-center">
                <AtomsBaseIcon name="user" :size="18" />
              </span>
              <span>{{ auth.isAuthenticated.value ? `Merhaba, ${auth.user.value?.displayName}` : 'Merhaba, Giriş yapın' }}</span>
            </NuxtLink>
            <button type="button" aria-label="Menüyü kapat" class="p-1 rounded hover:bg-white/10 transition-colors" @click="close">
              <AtomsBaseIcon name="close" :size="22" />
            </button>
          </div>

          <!-- Section 1: Öne çıkanlar -->
          <div class="py-3 border-b border-[#D5DBDB] dark:border-slate-800">
            <p class="px-8 py-2 text-[18px] font-bold text-[#111111] dark:text-white">Öne çıkanlar</p>
            <NuxtLink
              to="/bestsellers"
              class="block px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="close"
            >
              Çok Satanlar
            </NuxtLink>
            <NuxtLink
              to="/new-releases"
              class="block px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="close"
            >
              Yeni Çıkanlar
            </NuxtLink>
          </div>

          <!-- Section 2: Kategoriye Göre Alışveriş Yap -->
          <div class="py-3 border-b border-[#D5DBDB] dark:border-slate-800">
            <p class="px-8 py-2 text-[18px] font-bold text-[#111111] dark:text-white">Kategoriye Göre Alışveriş Yap</p>
            <NuxtLink
              v-for="cat in primaryCategories"
              :key="cat.label"
              :to="cat.to"
              class="flex items-center justify-between px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="close"
            >
              <span>{{ cat.label }}</span>
              <AtomsBaseIcon name="chevron-right" :size="16" class="text-[#879596]" />
            </NuxtLink>
            <template v-if="showAllCategories">
              <NuxtLink
                v-for="cat in extraCategories"
                :key="cat.label"
                :to="cat.to"
                class="flex items-center justify-between px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
                @click="close"
              >
                <span>{{ cat.label }}</span>
                <AtomsBaseIcon name="chevron-right" :size="16" class="text-[#879596]" />
              </NuxtLink>
            </template>
            <button
              type="button"
              class="w-full flex items-center gap-2 px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="showAllCategories = !showAllCategories"
            >
              <span>{{ showAllCategories ? 'Daha az görüntüle' : 'Tümünü görüntüle' }}</span>
              <AtomsBaseIcon
                name="chevron-down"
                :size="16"
                class="text-[#879596] transition-transform"
                :class="showAllCategories ? 'rotate-180' : ''"
              />
            </button>
          </div>

          <!-- Section 3: PROGRAMLAR VE ÖZELLİKLER -->
          <div class="py-3 border-b border-[#D5DBDB] dark:border-slate-800">
            <p class="px-8 py-2 text-[17px] font-bold uppercase tracking-wide text-[#111111] dark:text-white">PROGRAMLAR VE ÖZELLİKLER</p>
            <NuxtLink
              v-for="item in primaryPrograms"
              :key="item.label"
              :to="item.to"
              class="flex items-center justify-between px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="close"
            >
              <span>{{ item.label }}</span>
              <AtomsBaseIcon v-if="item.arrow" name="chevron-right" :size="16" class="text-[#879596]" />
            </NuxtLink>
            <template v-if="showAllPrograms">
              <NuxtLink
                v-for="item in extraPrograms"
                :key="item.label"
                :to="item.to"
                class="flex items-center justify-between px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
                @click="close"
              >
                <span>{{ item.label }}</span>
                <AtomsBaseIcon v-if="item.arrow" name="chevron-right" :size="16" class="text-[#879596]" />
              </NuxtLink>
            </template>
            <button
              type="button"
              class="w-full flex items-center gap-2 px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="showAllPrograms = !showAllPrograms"
            >
              <span>{{ showAllPrograms ? 'Daha az görüntüle' : 'Tümünü görüntüle' }}</span>
              <AtomsBaseIcon
                name="chevron-down"
                :size="16"
                class="text-[#879596] transition-transform"
                :class="showAllPrograms ? 'rotate-180' : ''"
              />
            </button>
          </div>

          <!-- Section 4: YARDIM VE AYARLAR -->
          <div class="py-3">
            <p class="px-8 py-2 text-[17px] font-bold uppercase tracking-wide text-[#111111] dark:text-white">YARDIM VE AYARLAR</p>
            <NuxtLink
              to="/account"
              class="block px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="close"
            >
              Hesabım
            </NuxtLink>
            <NuxtLink
              to="/customer-service"
              class="block px-8 py-2.5 text-[14px] hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="close"
            >
              Müşteri Hizmetleri
            </NuxtLink>
            <button
              type="button"
              class="w-full text-left px-8 py-2.5 text-[14px] text-[#007185] dark:text-cyan-300 hover:bg-[#EAEDED] dark:hover:bg-slate-800 transition-colors"
              @click="ui.toggleDarkMode()"
            >
              {{ ui.darkMode ? 'Açık Tema' : 'Koyu Tema' }}
            </button>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>
