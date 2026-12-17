<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import type { StatCardItem, StatTone } from "@/shared/interfaces/stat-card.interface";

const props = defineProps<{ item: StatCardItem }>();

const toneClasses: Record<StatTone, string> = {
  primary: "bg-primary-tint text-on-primary-tint",
  success: "bg-success-container text-on-success-container",
  warning: "bg-warning-container text-on-warning-container",
};
</script>

<template>
  <div
    class="p-gutter-lg rounded-xl bg-surface-container-lowest border border-outline-variant flex items-center justify-between gap-gutter-md h-full"
  >
    <div class="flex flex-col gap-gutter-xs">
      <span class="font-label text-label-md text-on-surface-variant">{{ props.item.label }}</span>
      <span class="font-headline text-headline-lg text-on-surface tabular-nums">{{ props.item.value }}</span>
      <span class="font-body text-body-sm text-on-surface-variant">{{ props.item.detail }}</span>
    </div>

    <span
      class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
      :class="toneClasses[props.item.tone]"
    >
      <MaterialIcon :name="props.item.icon" size="18px" />
    </span>
  </div>
</template>
