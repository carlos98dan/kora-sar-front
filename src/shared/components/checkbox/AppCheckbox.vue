<script setup lang="ts">
defineProps<{ id: string; label: string }>();

const model = defineModel<boolean>({ default: false });
</script>

<template>
  <label :for="id" class="inline-flex items-center gap-gutter-sm cursor-pointer">
    <input
      :id="id"
      v-model="model"
      type="checkbox"
      class="w-4 h-4 rounded-sm accent-primary"
    />
    <span class="font-body text-body-sm text-on-surface-variant">{{ label }}</span>
  </label>
</template>
