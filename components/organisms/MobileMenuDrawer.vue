<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const auth = useAuth()
const { categories, fetchCategories } = useProducts()

onMounted(() => {
  void fetchCategories()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-left">
    <div v-if="ui.isMobileMenuOpen" class="fixed inset-0 z-50 flex">
      <div class="absolute inset-0 bg-black/60" @click="ui.isMobileMenuOpen = false" />
      <aside class="relative w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col overflow-y-auto">
        <div class="bg-[#232F3E] text-white px-5 py-4 flex items-center justify-between">
          <NuxtLink :to="auth.isAuthenticated.value ? '/account' : '/auth/login'" class="flex items-center gap-2 font-bold" @click="ui.isMobileMenuOpen = false">
            <AtomsBaseIcon name="user" :size="20" />
            <span>{{ auth.user.value ? `Merhaba, ${auth.user.value.displayName}` : 'Merhaba, giriş yapın' }}</span>
          </NuxtLink>
          <button type="button" aria-label="Menüyü kapat" @click="ui.isMobileMenuOpen = false">
            <AtomsBaseIcon name="close" :size="22" />
          </button>
        </div>

        <div class="p-4 space-y-5 text-sm">
          <div>
            <h3 class="font-bold text-[#0F1111] dark:text-slate-100 mb-2">Öne Çıkanlar</h3>
            <ul class="space-y-2 text-[#0F1111] dark:text-slate-200">
              <li><NuxtLink to="/bestsellers" class="block hover:text-[#C7511F]" @click="ui.isMobileMenuOpen = false">Çok Satanlar</NuxtLink></li>
              <li><NuxtLink to="/deals" class="block hover:text-[#C7511F]" @click="ui.isMobileMenuOpen = false">Günün Fırsatları</NuxtLink></li>
              <li><NuxtLink to="/prime" class="block hover:text-[#C7511F]" @click="ui.isMobileMenuOpen = false">Amazon Prime</NuxtLink></li>
            </ul>
          </div>

          <AtomsBaseDivider />

          <div>
            <h3 class="font-bold text-[#0F1111] dark:text-slate-100 mb-2">Kategorilere Göre Alışveriş</h3>
            <ul class="space-y-2">
              <li v-for="cat in categories" :key="cat.slug">
                <NuxtLink
                  :to="`/category/${cat.slug}`"
                  class="flex items-center justify-between hover:text-[#C7511F]"
                  @click="ui.isMobileMenuOpen = false"
                >
                  <span>{{ cat.name }}</span>
                  <AtomsBaseIcon name="chevron-right" :size="15" />
                </NuxtLink>
              </li>
            </ul>
          </div>

          <AtomsBaseDivider />

          <div>
            <h3 class="font-bold text-[#0F1111] dark:text-slate-100 mb-2">Yardım ve Ayarlar</h3>
            <ul class="space-y-2">
              <li><NuxtLink to="/account" class="block hover:text-[#C7511F]" @click="ui.isMobileMenuOpen = false">Hesabım</NuxtLink></li>
              <li><NuxtLink to="/faq" class="block hover:text-[#C7511F]" @click="ui.isMobileMenuOpen = false">Sıkça Sorulan Sorular</NuxtLink></li>
              <li><NuxtLink to="/contact" class="block hover:text-[#C7511F]" @click="ui.isMobileMenuOpen = false">İletişim</NuxtLink></li>
              <li>
                <button type="button" class="text-[#007185] dark:text-cyan-300 hover:underline" @click="ui.toggleDarkMode()">
                  {{ ui.darkMode ? 'Açık Tema' : 'Koyu Tema' }}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
    </Transition>
  </Teleport>
</template>
