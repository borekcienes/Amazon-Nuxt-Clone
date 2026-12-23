<template>
  <div class="min-h-screen flex flex-col items-center justify-between bg-white dark:bg-slate-950 text-[#0F1111] dark:text-slate-100 py-8 px-4">
    <div class="w-full max-w-md flex flex-col items-center">
      <NuxtLink to="/" class="mb-6 flex flex-col items-center leading-none">
        <span class="text-3xl font-extrabold tracking-tight text-[#131921] dark:text-white">
          amazon<span class="text-sm font-normal">.com.tr</span>
        </span>
        <span class="text-xs font-bold text-[#00A8E1] self-end -mt-0.5">prime</span>
      </NuxtLink>
      <main class="w-full">
        <slot />
      </main>
    </div>

    <footer class="w-full max-w-lg border-t border-gray-200 dark:border-slate-800 pt-4 mt-8 text-center text-xs text-[#565959] dark:text-slate-400 space-y-2">
      <div class="flex justify-center gap-4">
        <NuxtLink to="/terms" class="text-[#007185] dark:text-cyan-300 hover:underline">Kullanım Koşulları</NuxtLink>
        <NuxtLink to="/privacy" class="text-[#007185] dark:text-cyan-300 hover:underline">Gizlilik Politikası</NuxtLink>
        <NuxtLink to="/faq" class="text-[#007185] dark:text-cyan-300 hover:underline">Yardım</NuxtLink>
      </div>
      <p>© 2026 Amazon.com.tr Eğitim Amaçlı Klon Projesi</p>
    </footer>
    <OrganismsToastContainer />
  </div>
</template>
