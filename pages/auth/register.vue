<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

const auth = useAuth()
const displayName = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const confirmError = ref('')

const { errors, validateAll } = useFormValidation({
  displayName: { required: true, minLength: 3, message: 'Ad soyad en az 3 karakter olmalıdır.' },
  email: { required: true, email: true, message: 'Geçerli bir e-posta adresi girin.' },
  password: { required: true, minLength: 6, message: 'Şifre en az 6 karakter olmalıdır.' }
})

async function onSubmit(): Promise<void> {
  confirmError.value = ''
  if (!validateAll({ displayName: displayName.value, email: email.value, password: password.value })) return
  if (password.value !== passwordConfirm.value) {
    confirmError.value = 'Şifreler birbiriyle eşleşmiyor.'
    return
  }
  const ok = await auth.register(displayName.value, email.value, password.value)
  if (ok) void navigateTo('/account')
}

useHead({ title: 'Hesap Oluştur — Amazon.com.tr Klon' })
</script>

<template>
  <form class="rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-3" @submit.prevent="onSubmit">
    <h1 class="text-2xl font-medium mb-2">Hesap oluştur</h1>
    <p v-if="auth.error.value" class="rounded bg-red-50 border border-red-200 p-2 text-xs text-[#CC0C39]" role="alert">
      {{ auth.error.value }}
    </p>

    <MoleculesFormField id="reg-name" v-model="displayName" label="Ad ve soyad" required :error="errors.displayName" />
    <MoleculesFormField id="reg-email" v-model="email" label="E-posta" type="email" required :error="errors.email" />
    <MoleculesFormField id="reg-pass" v-model="password" label="Şifre" type="password" hint="En az 6 karakter olmalıdır." required :error="errors.password" />
    <MoleculesFormField id="reg-pass2" v-model="passwordConfirm" label="Şifreyi tekrar girin" type="password" required :error="confirmError" />

    <AtomsBaseButton type="submit" variant="primary" full-width :loading="auth.loading.value">Devam et</AtomsBaseButton>

    <p class="text-xs text-[#565959] dark:text-slate-400 pt-2">
      Zaten bir hesabınız var mı?
      <NuxtLink to="/auth/login" class="text-[#007185] dark:text-cyan-300 hover:underline font-semibold">Giriş yapın</NuxtLink>
    </p>
  </form>
</template>
