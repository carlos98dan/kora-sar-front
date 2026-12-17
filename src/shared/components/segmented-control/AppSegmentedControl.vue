<script setup lang="ts">
export interface SegmentedOption {
  value: string;
  label: string;
}

const props = defineProps<{
  label: string;
  options: SegmentedOption[];
}>();

const model = defineModel<string>({ required: true });
</script>

<template>
  <div
    role="group"
    :aria-label="props.label"
    class="inline-flex items-center p-gutter-xs rounded-full bg-surface-container-low border border-outline-variant"
  >
    <button
      v-for="option in props.options"
      :key="option.value"
      type="button"
      :aria-pressed="model === option.value"
      :class="[
        'px-gutter-md py-gutter-xs rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change',
        model === option.value
          ? 'bg-surface-container-lowest text-on-surface border border-outline-variant'
          : 'text-on-surface-variant hover:text-on-surface',
      ]"
      @click="model = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>
