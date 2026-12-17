<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

type AlertVariant = "success" | "error";

const props = withDefaults(
  defineProps<{
    variant?: AlertVariant;
    title: string;
    message: string;
  }>(),
  { variant: "error" },
);

const variantConfig: Record<AlertVariant, { icon: string; classes: string }> = {
  success: {
    icon: "check_circle",
    classes: "bg-success-container text-on-success-container",
  },
  error: {
    icon: "error",
    classes: "bg-error-container text-on-error-container",
  },
};
</script>

<template>
  <div
    role="alert"
    class="p-gutter-md rounded-lg flex items-start gap-gutter-sm"
    :class="variantConfig[props.variant].classes"
  >
    <MaterialIcon :name="variantConfig[props.variant].icon" size="18px" class="shrink-0" />
    <div class="flex flex-col gap-gutter-xs">
      <span class="font-label text-label-md">{{ props.title }}</span>
      <span class="font-body text-body-sm">{{ props.message }}</span>
    </div>
  </div>
</template>
