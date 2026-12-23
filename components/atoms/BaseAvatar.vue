<script setup lang="ts">
interface Props {
  name: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md'
})

const initials = computed<string>(() => {
  const parts = props.name.trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || 'A'
})
</script>

<template>
  <span
    class="inline-flex items-center justify-center rounded-full bg-[#232F3E] text-white font-bold select-none"
    :class="size === 'sm' ? 'h-7 w-7 text-xs' : size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-sm'"
    :aria-label="name"
  >
    {{ initials }}
  </span>
</template>
