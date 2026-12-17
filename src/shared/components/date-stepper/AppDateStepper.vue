<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  label: string;
  previousLabel: string;
  nextLabel: string;
}>();

const emit = defineEmits<{
  previous: [];
  next: [];
}>();
</script>

<template>
  <div class="inline-flex items-center gap-gutter-xs p-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant">
    <button
      type="button"
      :aria-label="props.previousLabel"
      class="w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors duration-state-change"
      @click="emit('previous')"
    >
      <MaterialIcon name="chevron_left" size="18px" />
    </button>

    <span class="px-gutter-md font-label text-label-lg text-on-surface tabular-nums">{{ props.label }}</span>

    <button
      type="button"
      :aria-label="props.nextLabel"
      class="w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors duration-state-change"
      @click="emit('next')"
    >
      <MaterialIcon name="chevron_right" size="18px" />
    </button>
  </div>
</template>
