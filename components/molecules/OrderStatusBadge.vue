<script setup lang="ts">
import type { OrderStatus } from '~/types'

interface Props {
  status: OrderStatus
}

const props = defineProps<Props>()

const variant = computed<'success' | 'prime' | 'warning' | 'deal'>(() => {
  switch (props.status) {
    case 'Teslim Edildi':
      return 'success'
    case 'Kargoda':
      return 'prime'
    case 'İptal Edildi':
      return 'deal'
    default:
      return 'warning'
  }
})
</script>

<template>
  <AtomsBaseBadge :variant="variant" size="sm">{{ status }}</AtomsBaseBadge>
</template>
