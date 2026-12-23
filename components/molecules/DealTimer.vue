<script setup lang="ts">
interface Props {
  label?: string
  initialSeconds?: number
}

const props = withDefaults(defineProps<Props>(), {
  label: 'Fırsatın bitmesine:',
  initialSeconds: 18420
})

const secondsLeft = ref(props.initialSeconds)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  timer = setInterval(() => {
    if (secondsLeft.value > 0) secondsLeft.value -= 1
  }, 1000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const formatted = computed<string>(() => {
  const h = Math.floor(secondsLeft.value / 3600)
  const m = Math.floor((secondsLeft.value % 3600) / 60)
  const s = secondsLeft.value % 60
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':')
})
</script>

<template>
  <div class="inline-flex items-center gap-1.5 rounded bg-[#CC0C39]/10 px-2 py-1 text-xs font-semibold text-[#CC0C39]">
    <AtomsBaseIcon name="clock" :size="14" />
    <span>{{ label }}</span>
    <span class="font-mono font-bold">{{ formatted }}</span>
  </div>
</template>
