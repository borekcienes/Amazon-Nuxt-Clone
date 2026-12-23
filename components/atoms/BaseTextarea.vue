<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
  rows?: number
  id?: string
  hasError?: boolean
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  rows: 4,
  hasError: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <textarea
    :id="id"
    :value="modelValue"
    :rows="rows"
    :placeholder="placeholder"
    class="w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-900 text-[#0F1111] dark:text-slate-100 focus:outline-none focus:ring-2"
    :class="hasError ? 'border-[#CC0C39] focus:ring-[#CC0C39]/40' : 'border-[#888C8C] dark:border-slate-600 focus:border-[#007185] focus:ring-[#007185]/30'"
    @input="onInput"
  />
</template>
