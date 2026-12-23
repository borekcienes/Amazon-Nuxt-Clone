<script setup lang="ts">
const route = useRoute()
const auth = useAuth()
const router = useRouter()

const menuItems = [
  { label: 'Hesap Özeti', to: '/account' },
  { label: 'Siparişlerim', to: '/account/orders' },
  { label: 'Adreslerim', to: '/account/addresses' },
  { label: 'Favorilerim', to: '/account/favorites' },
  { label: 'Değerlendirmelerim', to: '/account/reviews' }
]

async function handleLogout(): Promise<void> {
  await auth.logout()
  void router.push('/')
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#E3E6E6] dark:bg-slate-950 text-[#0F1111] dark:text-slate-100">
    <OrganismsAppHeader />
    <OrganismsSubNav />
    <main class="flex-1 max-w-[1280px] w-full mx-auto px-3 sm:px-4 py-6">
      <div class="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5">
        <aside class="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 h-fit">
          <div class="flex items-center gap-3 pb-3 mb-3 border-b border-gray-200 dark:border-slate-700">
            <AtomsBaseAvatar :name="auth.user.value?.displayName || 'Kullanıcı'" size="md" />
            <div class="min-w-0">
              <p class="text-sm font-bold truncate">{{ auth.user.value?.displayName || 'Hesabım' }}</p>
              <p class="text-xs text-[#565959] dark:text-slate-400 truncate">{{ auth.user.value?.email }}</p>
            </div>
          </div>

          <nav class="space-y-1 text-sm">
            <NuxtLink
              v-for="item in menuItems"
              :key="item.to"
              :to="item.to"
              class="block rounded px-3 py-2 transition-colors"
              :class="
                route.path === item.to
                  ? 'bg-[#E7F4F5] dark:bg-cyan-950 text-[#007185] dark:text-cyan-200 font-bold'
                  : 'hover:bg-gray-100 dark:hover:bg-slate-800'
              "
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <AtomsBaseDivider class="my-3" />

          <AtomsBaseButton variant="outline" size="sm" full-width @click="handleLogout">
            Çıkış Yap
          </AtomsBaseButton>
        </aside>

        <section class="min-w-0">
          <slot />
        </section>
      </div>
    </main>
    <OrganismsAppFooter />
    <OrganismsMiniCartDrawer />
    <OrganismsMobileMenuDrawer />
    <OrganismsToastContainer />
  </div>
</template>
