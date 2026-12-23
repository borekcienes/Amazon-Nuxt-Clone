<template>
  <div class="min-h-screen flex flex-col bg-[#F7F8F8] dark:bg-slate-950 text-[#0F1111] dark:text-slate-100">
    <header class="bg-gradient-to-b from-white to-[#F0F2F2] dark:from-slate-900 dark:to-slate-950 border-b border-gray-200 dark:border-slate-800 py-3 px-4">
      <div class="max-w-5xl mx-auto flex items-center justify-between">
        <NuxtLink to="/" class="text-xl font-extrabold tracking-tight">
          amazon<span class="text-xs font-normal">.com.tr</span>
        </NuxtLink>
        <h1 class="text-lg sm:text-xl font-semibold">Güvenli Ödeme</h1>
        <NuxtLink to="/cart" class="text-xs text-[#007185] dark:text-cyan-300 hover:underline">
          Sepete Dön
        </NuxtLink>
      </div>
    </header>
    <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
      <slot />
    </main>
    <OrganismsToastContainer />
  </div>
</template>
