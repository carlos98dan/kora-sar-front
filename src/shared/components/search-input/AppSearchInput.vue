<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = withDefaults(
  defineProps<{
    label: string;
    placeholder?: string;
  }>(),
  { placeholder: "" },
);

const model = defineModel<string>({ default: "" });
</script>

<template>
  <label class="relative flex items-center w-full max-w-sm">
    <span class="sr-only">{{ props.label }}</span>
    <MaterialIcon
      name="search"
      size="18px"
      class="absolute left-3 text-on-surface-variant pointer-events-none"
    />
    <input
      v-model="model"
      type="search"
      :placeholder="props.placeholder"
      class="w-full pl-10 pr-gutter-lg py-gutter-sm rounded-full bg-surface-container-low border border-outline-variant font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:bg-surface-container-lowest focus:border-primary focus:ring-2 focus:ring-primary-tint focus:outline-none transition-colors duration-state-change"
    />
  </label>
</template>
