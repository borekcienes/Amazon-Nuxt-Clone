<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

defineProps<Props>()

function goHome(): void {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-[#E3E6E6] dark:bg-slate-950 p-6 text-center">
    <p class="text-5xl font-extrabold text-[#131921] dark:text-amber-400">{{ error.statusCode || 500 }}</p>
    <h1 class="mt-3 text-xl font-bold text-[#0F1111] dark:text-slate-100">
      {{ error.statusCode === 404 ? 'Aradığınız sayfa bulunamadı' : 'Beklenmeyen bir hata oluştu' }}
    </h1>
    <p class="mt-2 max-w-md text-sm text-[#565959] dark:text-slate-400">
      {{ error.statusMessage || 'Lütfen ana sayfaya dönüp tekrar deneyin.' }}
    </p>
    <AtomsBaseButton variant="primary" class="mt-6" @click="goHome">
      Ana Sayfaya Dön
    </AtomsBaseButton>
  </div>
</template>
