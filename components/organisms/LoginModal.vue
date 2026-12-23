<script setup lang="ts">
import { useUiStore } from '~/stores/ui'

const ui = useUiStore()
const auth = useAuth()
const email = ref('')
const password = ref('')

const { errors, validateAll, clearErrors } = useFormValidation({
  email: { required: true, email: true, message: 'Geçerli bir e-posta adresi girin.' },
  password: { required: true, minLength: 6, message: 'Şifreniz en az 6 karakter olmalıdır.' }
})

function close(): void {
  clearErrors()
  ui.isLoginModalOpen = false
}

function fillDemo(): void {
  email.value = 'demo@amazon.com.tr'
  password.value = 'password123'
}

async function onSubmit(): Promise<void> {
  if (!validateAll({ email: email.value, password: password.value })) return
  const ok = await auth.login(email.value, password.value)
  if (ok) {
    email.value = ''
    password.value = ''
    close()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-pop">
    <div v-if="ui.isLoginModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
      <div class="absolute inset-0 bg-black/55" @click="close" />
      <form class="modal-panel relative w-full max-w-md rounded-lg bg-white dark:bg-slate-900 shadow-2xl overflow-hidden" @submit.prevent="onSubmit">
        <div class="flex items-center justify-between px-5 py-3 bg-[#131921] text-white">
          <h2 id="login-modal-title" class="text-sm font-bold">Hesabınıza Giriş Yapın</h2>
          <button type="button" aria-label="Giriş penceresini kapat" @click="close">
            <AtomsBaseIcon name="close" :size="18" />
          </button>
        </div>

        <div class="p-5 space-y-3">
          <p v-if="auth.error.value" class="rounded bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700 p-2 text-xs text-[#CC0C39]" role="alert">
            {{ auth.error.value }}
          </p>

          <MoleculesFormField id="modal-login-email" v-model="email" label="E-posta" type="email" autocomplete="email" required :error="errors.email" />
          <MoleculesFormField id="modal-login-password" v-model="password" label="Şifre" type="password" autocomplete="current-password" required :error="errors.password" />

          <AtomsBaseButton type="submit" variant="primary" full-width :loading="auth.loading.value">
            Giriş Yap
          </AtomsBaseButton>

          <div class="flex items-center justify-between text-xs pt-1">
            <button type="button" class="text-[#007185] dark:text-cyan-300 hover:underline" @click="fillDemo">
              Demo bilgileri doldur
            </button>
            <NuxtLink to="/auth/forgot-password" class="text-[#007185] dark:text-cyan-300 hover:underline" @click="close">
              Şifremi unuttum
            </NuxtLink>
          </div>

          <AtomsBaseDivider label="veya" />

          <NuxtLink to="/auth/register" class="block" @click="close">
            <AtomsBaseButton variant="outline" full-width size="sm">Yeni Hesap Oluştur</AtomsBaseButton>
          </NuxtLink>
        </div>
      </form>
    </div>
    </Transition>
  </Teleport>
</template>
