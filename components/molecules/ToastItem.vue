<script setup lang="ts">
import type { ToastMessage } from '~/types'

interface Props {
  toast: ToastMessage
}

const props = defineProps<Props>()

const emit = defineEmits<{
  dismiss: [id: number]
}>()

const toneClass = computed<string>(() => {
  switch (props.toast.type) {
    case 'success':
      return 'bg-[#067D62] text-white'
    case 'error':
      return 'bg-[#CC0C39] text-white'
    case 'warning':
      return 'bg-[#FFA41C] text-[#0F1111]'
    default:
      return 'bg-[#232F3E] text-white'
  }
})
</script>

<template>
  <div
    class="flex items-center justify-between gap-3 rounded-md px-4 py-3 text-sm shadow-lg min-w-[260px] max-w-sm"
    :class="toneClass"
    role="status"
  >
    <div class="flex items-center gap-2">
      <AtomsBaseIcon
        :name="toast.type === 'success' ? 'check' : toast.type === 'error' ? 'alert' : 'info'"
        :size="16"
      />
      <span>{{ toast.text }}</span>
    </div>
    <button type="button" aria-label="Bildirimi kapat" class="opacity-80 hover:opacity-100" @click="emit('dismiss', toast.id)">
      <AtomsBaseIcon name="close" :size="15" />
    </button>
  </div>
</template>
