<script setup lang="ts">
import { computed } from "vue";
import { useToastStore } from "@/stores/toast.store";
import AppToast from "@/shared/components/toast/AppToast.vue";
import type { ToastPosition } from "@/shared/interfaces/toast.interface";

const props = withDefaults(
  defineProps<{
    position?: ToastPosition;
  }>(),
  { position: "bottom-center" },
);

const toastStore = useToastStore();

const POSITION_CLASSES: Record<ToastPosition, string> = {
  "top-left": "top-6 left-6",
  "top-center": "top-6 left-1/2 -translate-x-1/2",
  "top-right": "top-6 right-6",
  "bottom-left": "bottom-6 left-6",
  "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-6 right-6",
};

const isTop = computed(() => props.position.startsWith("top"));
</script>

<template>
  <div
    class="fixed z-50 w-[24rem] max-w-[calc(100%_-_2rem)] flex flex-col gap-gutter-sm pointer-events-none"
    :class="[POSITION_CLASSES[props.position], isTop ? 'toast-stack-top' : 'toast-stack-bottom']"
  >
    <TransitionGroup name="toast">
      <AppToast
        v-for="toast in toastStore.toasts"
        :key="toast.id"
        class="pointer-events-auto"
        :variant="toast.variant"
        :title="toast.title"
        :message="toast.message"
        @close="toastStore.dismiss(toast.id)"
      />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active {
  transition:
    opacity 220ms cubic-bezier(0.2, 0, 0, 1),
    transform 220ms cubic-bezier(0.2, 0, 0, 1);
}

.toast-leave-active {
  transition:
    opacity 160ms cubic-bezier(0.3, 0, 1, 1),
    transform 160ms cubic-bezier(0.3, 0, 1, 1);
}

.toast-stack-bottom .toast-enter-from,
.toast-stack-bottom .toast-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

.toast-stack-top .toast-enter-from,
.toast-stack-top .toast-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
