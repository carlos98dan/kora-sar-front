<script setup lang="ts">
import type { ToastVariant } from "@/shared/interfaces/toast.interface";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = withDefaults(
  defineProps<{
    variant?: ToastVariant;
    title: string;
    message: string;
  }>(),
  { variant: "error" },
);

const emit = defineEmits<{
  close: [];
}>();

const variantConfig: Record<ToastVariant, { icon: string; classes: string }> = {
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
    class="w-full p-gutter-md rounded-lg shadow-xl flex items-start gap-gutter-sm"
    :class="variantConfig[props.variant].classes"
  >
    <MaterialIcon :name="variantConfig[props.variant].icon" size="18px" class="shrink-0" />

    <div class="flex flex-col gap-gutter-xs min-w-0 flex-1">
      <span class="font-label text-label-md">{{ props.title }}</span>
      <span class="font-body text-body-sm">{{ props.message }}</span>
    </div>

    <button
      type="button"
      aria-label="Cerrar notificación"
      class="shrink-0 w-6 h-6 rounded-full inline-flex items-center justify-center cursor-pointer hover:bg-black/10 transition-colors duration-state-change focus:outline-none"
      @click="emit('close')"
    >
      <MaterialIcon name="close" size="16px" />
    </button>
  </div>
</template>
