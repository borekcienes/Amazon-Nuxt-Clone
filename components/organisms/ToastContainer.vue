<script setup lang="ts">
const { toasts, dismiss } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      <MoleculesToastItem
        v-for="item in toasts"
        :key="item.id"
        :toast="item"
        @dismiss="dismiss"
      />
    </div>
  </Teleport>
</template>
