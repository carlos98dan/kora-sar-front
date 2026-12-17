<script setup lang="ts">
import type { BadgeTone } from "@/shared/interfaces/badge.interface";

const props = withDefaults(defineProps<{ tone?: BadgeTone }>(), { tone: "primary" });

const toneClasses: Record<BadgeTone, string> = {
  primary: "bg-primary-tint text-on-primary-tint",
  secondary: "bg-secondary-container text-on-secondary-container",
  success: "bg-success-container text-on-success-container",
  warning: "bg-warning-container text-on-warning-container",
};
</script>

<template>
  <span
    class="inline-flex px-gutter-md py-gutter-xs rounded-full font-label text-label-sm"
    :class="toneClasses[props.tone]"
  >
    <slot />
  </span>
</template>
