<script setup lang="ts">
interface SelectOption {
  label: string
  value: string
}

interface Props {
  modelValue: string
  options: SelectOption[]
  id?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <select
    :id="id"
    :value="modelValue"
    :disabled="disabled"
    class="w-full rounded border border-[#888C8C] dark:border-slate-600 bg-[#F0F2F2] dark:bg-slate-800 px-3 py-2 text-sm text-[#0F1111] dark:text-slate-100 focus:border-[#007185] focus:outline-none focus:ring-2 focus:ring-[#007185]/30"
    @change="onChange"
  >
    <option v-for="opt in options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</template>
