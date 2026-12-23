<script setup lang="ts">
interface Props {
  label: string
  modelValue: string
  id: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'number'
  placeholder?: string
  error?: string
  required?: boolean
  hint?: string
  autocomplete?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  error: '',
  required: false,
  hint: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  blur: []
}>()
</script>

<template>
  <div class="mb-3">
    <AtomsBaseLabel :for-id="id" :required="required">{{ label }}</AtomsBaseLabel>
    <AtomsBaseInput
      :id="id"
      :type="type"
      :model-value="modelValue"
      :placeholder="placeholder"
      :has-error="Boolean(error)"
      :autocomplete="autocomplete"
      @update:model-value="emit('update:modelValue', $event)"
      @blur="emit('blur')"
    />
    <p v-if="error" class="mt-1 flex items-center gap-1 text-xs text-[#CC0C39]" role="alert">
      <AtomsBaseIcon name="alert" :size="13" />
      <span>{{ error }}</span>
    </p>
    <p v-else-if="hint" class="mt-1 text-xs text-[#565959] dark:text-slate-400">{{ hint }}</p>
  </div>
</template>
