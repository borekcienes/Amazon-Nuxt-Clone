<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string
  id?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  label: '',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.checked)
}
</script>

<template>
  <label :for="id" class="inline-flex items-center gap-2 text-sm text-[#0F1111] dark:text-slate-200 cursor-pointer select-none">
    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      class="h-4 w-4 rounded border-gray-400 accent-[#007185] focus:ring-[#007185]"
      @change="onChange"
    >
    <span v-if="label">{{ label }}</span>
    <slot />
  </label>
</template>
