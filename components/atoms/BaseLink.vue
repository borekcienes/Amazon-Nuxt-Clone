<script setup lang="ts">
interface Props {
  to: string
  external?: boolean
}

withDefaults(defineProps<Props>(), {
  external: false
})
</script>

<template>
  <a
    v-if="external"
    :href="to"
    target="_blank"
    rel="noopener noreferrer"
    class="text-[#007185] dark:text-cyan-300 hover:text-[#C7511F] hover:underline transition-colors"
  >
    <slot />
  </a>
  <NuxtLink
    v-else
    :to="to"
    class="text-[#007185] dark:text-cyan-300 hover:text-[#C7511F] hover:underline transition-colors"
  >
    <slot />
  </NuxtLink>
</template>
