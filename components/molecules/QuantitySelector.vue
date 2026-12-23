<script setup lang="ts">
interface Props {
  modelValue: number
  min?: number
  max?: number
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 10
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function decrease(): void {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1)
  }
}

function increase(): void {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1)
  }
}
</script>

<template>
  <div class="inline-flex items-center rounded-full border border-[#D5D9D9] dark:border-slate-600 bg-[#F0F2F2] dark:bg-slate-800 shadow-sm">
    <button
      type="button"
      aria-label="Adedi azalt"
      :disabled="modelValue <= min"
      class="px-2.5 py-1 text-[#0F1111] dark:text-slate-100 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-l-full disabled:opacity-40"
      @click="decrease"
    >
      <AtomsBaseIcon name="minus" :size="14" />
    </button>
    <span class="min-w-[2rem] text-center text-xs font-bold text-[#0F1111] dark:text-slate-100">{{ modelValue }}</span>
    <button
      type="button"
      aria-label="Adedi artır"
      :disabled="modelValue >= max"
      class="px-2.5 py-1 text-[#0F1111] dark:text-slate-100 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-r-full disabled:opacity-40"
      @click="increase"
    >
      <AtomsBaseIcon name="plus" :size="14" />
    </button>
  </div>
</template>
