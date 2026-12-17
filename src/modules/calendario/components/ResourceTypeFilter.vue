<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import type { ResourceFilter } from "@/modules/calendario/interfaces/calendario.interface";

export interface ResourceFilterOption {
  value: ResourceFilter;
  label: string;
  icon?: string;
}

const props = defineProps<{
  options: ResourceFilterOption[];
}>();

const model = defineModel<ResourceFilter>({ required: true });
</script>

<template>
  <div role="group" aria-label="Filtrar por tipo de recurso" class="flex flex-wrap items-center gap-gutter-sm">
    <button
      v-for="option in props.options"
      :key="option.value"
      type="button"
      :aria-pressed="model === option.value"
      :class="[
        'inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change',
        model === option.value
          ? 'bg-primary text-on-primary'
          : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:text-on-surface',
      ]"
      @click="model = option.value"
    >
      <MaterialIcon v-if="option.icon" :name="option.icon" size="15px" />
      <span>{{ option.label }}</span>
    </button>
  </div>
</template>
