<script setup lang="ts">
type ButtonVariant = "primary" | "link" | "pill" | "glass" | "icon";

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    type?: "button" | "submit";
    block?: boolean;
    disabled?: boolean;
  }>(),
  {
    variant: "primary",
    type: "button",
    block: false,
    disabled: false,
  },
);

const baseClasses =
  "inline-flex items-center justify-center gap-gutter-sm cursor-pointer transition-colors duration-state-change focus:outline-none disabled:opacity-85 disabled:cursor-wait";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover hover:text-on-primary-hover",
  link: "font-label text-label-md text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded-sm",
  pill: "px-gutter-md py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container font-label text-label-md",
  glass:
    "px-gutter-lg py-gutter-sm rounded-full bg-[#191C1D]/65 hover:bg-[#191C1D]/80 backdrop-blur-md border border-white/25 text-white font-label text-label-md",
  icon: "w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container-low",
};
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled"
    :class="[baseClasses, variantClasses[props.variant], props.block ? 'w-full' : '']"
  >
    <slot />
  </button>
</template>
