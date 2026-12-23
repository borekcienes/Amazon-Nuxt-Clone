<script setup lang="ts">
interface Props {
  star: number
  percent: number
}

defineProps<Props>()
</script>

<template>
  <div class="flex items-center gap-2 text-xs">
    <span class="w-12 text-[#007185] dark:text-cyan-300 shrink-0">{{ star }} yıldız</span>
    <div class="flex-1 h-4 bg-gray-200 dark:bg-slate-700 rounded overflow-hidden">
      <div class="h-full bg-[#FFA41C]" :style="{ width: `${percent}%` }" />
    </div>
    <span class="w-9 text-right text-[#565959] dark:text-slate-400 shrink-0">%{{ percent }}</span>
  </div>
</template>
