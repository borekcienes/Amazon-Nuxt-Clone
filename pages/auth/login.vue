<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

const auth = useAuth()
const route = useRoute()
const email = ref('')
const password = ref('')

const { errors, validateAll } = useFormValidation({
  email: { required: true, email: true, message: 'Geçerli bir e-posta adresi girin.' },
  password: { required: true, minLength: 6, message: 'Şifreniz en az 6 karakter olmalıdır.' }
})

async function onSubmit(): Promise<void> {
  if (!validateAll({ email: email.value, password: password.value })) return
  const ok = await auth.login(email.value, password.value)
  if (ok) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/account'
    void navigateTo(redirect)
  }
}

function fillDemo(): void {
  email.value = 'demo@amazon.com.tr'
  password.value = 'password123'
}

useHead({ title: 'Giriş Yap — Amazon.com.tr Klon' })
</script>

<template>
  <div class="space-y-4">
    <form class="rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-3" @submit.prevent="onSubmit">
      <h1 class="text-2xl font-medium mb-2">Giriş yap</h1>
      <p v-if="auth.error.value" class="rounded bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700 p-2 text-xs text-[#CC0C39]" role="alert">
        {{ auth.error.value }}
      </p>

      <MoleculesFormField id="login-email" v-model="email" label="E-posta" type="email" autocomplete="email" required :error="errors.email" />
      <MoleculesFormField id="login-password" v-model="password" label="Şifre" type="password" autocomplete="current-password" required :error="errors.password" />

      <AtomsBaseButton type="submit" variant="primary" full-width :loading="auth.loading.value">Giriş yap</AtomsBaseButton>

      <div class="flex items-center justify-between text-xs pt-1">
        <button type="button" class="text-[#007185] dark:text-cyan-300 hover:underline" @click="fillDemo">
          Demo bilgileri doldur
        </button>
        <NuxtLink to="/auth/forgot-password" class="text-[#007185] dark:text-cyan-300 hover:underline">
          Şifremi unuttum
        </NuxtLink>
      </div>
    </form>

    <AtomsBaseDivider label="Amazon hesabınız yok mu?" />

    <NuxtLink to="/auth/register" class="block">
      <AtomsBaseButton variant="outline" full-width>Amazon hesabınızı oluşturun</AtomsBaseButton>
    </NuxtLink>
  </div>
</template>
