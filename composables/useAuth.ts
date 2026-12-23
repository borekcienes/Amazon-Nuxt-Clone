import { useAuthStore } from '~/stores/auth'
import { useUiStore } from '~/stores/ui'

export function useAuth() {
  const auth = useAuthStore()
  const ui = useUiStore()

  async function loginWithFeedback(email: string, password: string): Promise<boolean> {
    const ok = await auth.login(email, password)
    if (ok) ui.showToast(`Hoş geldiniz, ${auth.user?.displayName ?? ''}!`, 'success')
    return ok
  }

  async function registerWithFeedback(name: string, email: string, password: string): Promise<boolean> {
    const ok = await auth.register(name, email, password)
    if (ok) ui.showToast('Hesabınız başarıyla oluşturuldu.', 'success')
    return ok
  }

  async function logoutWithFeedback(): Promise<void> {
    await auth.logout()
    ui.showToast('Oturumunuz kapatıldı.', 'info')
  }

  return {
    user: computed(() => auth.user),
    isAuthenticated: computed(() => auth.isAuthenticated),
    addresses: computed(() => auth.addresses),
    defaultAddress: computed(() => auth.defaultAddress),
    loading: computed(() => auth.loading),
    error: computed(() => auth.error),
    initAuth: auth.initAuth,
    login: loginWithFeedback,
    register: registerWithFeedback,
    logout: logoutWithFeedback,
    sendPasswordReset: auth.sendPasswordReset,
    updateUserProfile: auth.updateUserProfile,
    saveAddress: auth.saveAddress,
    deleteAddress: auth.deleteAddress
  }
}
