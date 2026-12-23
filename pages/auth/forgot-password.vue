<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

const auth = useAuth()
const email = ref('')
const sent = ref(false)

const { errors, validateAll } = useFormValidation({
  email: { required: true, email: true, message: 'Geçerli bir e-posta adresi girin.' }
})

async function onSubmit(): Promise<void> {
  if (!validateAll({ email: email.value })) return
  const ok = await auth.sendPasswordReset(email.value)
  if (ok) sent.value = true
}

useHead({ title: 'Şifre Sıfırlama — Amazon.com.tr Klon' })
</script>

<template>
  <div class="rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-3">
    <h1 class="text-2xl font-medium">Şifre yardımı</h1>
    <div v-if="sent" class="rounded bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 p-3 text-sm text-emerald-800 dark:text-emerald-200">
      Şifre sıfırlama bağlantısı <strong>{{ email }}</strong> adresine gönderildi (demo simülasyonu).
    </div>
    <form v-else class="space-y-3" @submit.prevent="onSubmit">
      <p class="text-xs text-[#565959] dark:text-slate-400">
        Hesabınızla ilişkili e-posta adresini girin.
      </p>
      <MoleculesFormField id="fp-email" v-model="email" label="E-posta" type="email" required :error="errors.email" />
      <AtomsBaseButton type="submit" variant="primary" full-width :loading="auth.loading.value">Sıfırlama Bağlantısı Gönder</AtomsBaseButton>
    </form>
    <p class="text-xs pt-2">
      <NuxtLink to="/auth/login" class="text-[#007185] dark:text-cyan-300 hover:underline">← Giriş sayfasına dön</NuxtLink>
    </p>
  </div>
</template>
