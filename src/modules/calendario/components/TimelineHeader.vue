<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  hours: number[];
}>();

const gridStyle = computed(() => ({
  gridTemplateColumns: `224px repeat(${props.hours.length}, minmax(0, 1fr))`,
}));

const formatHour = (hour: number): string => `${String(hour).padStart(2, "0")}:00`;
</script>

<template>
  <div class="grid bg-surface-container-low border-b border-outline-variant" :style="gridStyle">
    <div class="px-gutter-lg py-gutter-md border-r border-outline-variant flex items-center">
      <span class="font-label text-label-md text-on-surface-variant">Recurso</span>
    </div>

    <div
      v-for="hour in props.hours"
      :key="hour"
      class="py-gutter-md text-center border-r border-outline-variant last:border-r-0"
    >
      <span class="font-mono text-mono-md text-on-surface-variant tabular-nums">{{ formatHour(hour) }}</span>
    </div>
  </div>
</template>
