import type { ToastMessage } from '~/types'
import { useUiStore } from '~/stores/ui'

export function useToast() {
  const ui = useUiStore()
  return {
    toasts: computed(() => ui.toasts),
    show: (text: string, type: ToastMessage['type'] = 'success') => ui.showToast(text, type),
    dismiss: (id: number) => ui.dismissToast(id)
  }
}
