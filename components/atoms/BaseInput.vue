<script setup lang="ts">
interface Props {
  modelValue: string | number
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'number'
  placeholder?: string
  id?: string
  name?: string
  disabled?: boolean
  hasError?: boolean
  autocomplete?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false,
  hasError: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
  focus: []
  keydown: [event: KeyboardEvent]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <input
    :id="id"
    :name="name"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :autocomplete="autocomplete"
    class="w-full rounded border px-3 py-2 text-sm bg-white dark:bg-slate-900 text-[#0F1111] dark:text-slate-100 placeholder-[#767676] focus:outline-none focus:ring-2 transition-colors disabled:opacity-60"
    :class="hasError ? 'border-[#CC0C39] focus:ring-[#CC0C39]/40' : 'border-[#888C8C] dark:border-slate-600 focus:border-[#007185] focus:ring-[#007185]/30'"
    @input="onInput"
    @blur="emit('blur')"
    @focus="emit('focus')"
    @keydown="emit('keydown', $event)"
  >
</template>
