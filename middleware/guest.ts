import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  if (!auth.initialized) {
    await auth.initAuth()
  }
  if (auth.isAuthenticated) {
    return navigateTo('/account')
  }
})
