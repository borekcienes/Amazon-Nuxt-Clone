<script setup lang="ts">
import { splitPrice } from '~/utils/format'

interface Props {
  amount: number
  size?: 'sm' | 'md' | 'lg'
  strike?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  strike: false
})

const parts = computed(() => splitPrice(props.amount))
</script>

<template>
  <span
    class="inline-flex items-start font-medium leading-none"
    :class="[
      strike ? 'line-through text-[#565959] dark:text-slate-400 text-xs font-normal' : 'text-[#0F1111] dark:text-slate-100'
    ]"
  >
    <span
      class="font-bold"
      :class="strike ? '' : size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-xl'"
    >{{ parts.whole }}</span>
    <span
      v-if="!strike"
      class="text-[11px] font-bold mt-[1px]"
    >,{{ parts.fraction }}</span>
    <span
      class="ml-0.5"
      :class="strike ? '' : 'text-[11px] font-semibold mt-[1px]'"
    >{{ strike ? `,${parts.fraction} TL` : 'TL' }}</span>
  </span>
</template>
