<script setup lang="ts">
useHead({ title: '404 — Sayfa Bulunamadı' })
</script>

<template>
  <div class="max-w-xl mx-auto px-4 py-16">
    <MoleculesEmptyState
      title="404 — Aradığınız sayfa bulunamadı"
      description="Bağlantı hatalı olabilir veya sayfa taşınmış olabilir."
      cta-label="Ana Sayfaya Dön"
      cta-to="/"
    />
  </div>
</template>
