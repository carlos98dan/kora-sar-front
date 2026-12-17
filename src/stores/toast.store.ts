import { defineStore } from "pinia";
import { ref } from "vue";
import type { ToastInput, ToastMessage } from "@/shared/interfaces/toast.interface";

const TOAST_DURATION_MS = 4000;

export const useToastStore = defineStore("toast", () => {
  const toasts = ref<ToastMessage[]>([]);
  let lastId = 0;

  const dismiss = (id: number): void => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  };

  const show = (input: ToastInput): void => {
    lastId += 1;
    const id = lastId;

    toasts.value.push({ id, ...input });
    window.setTimeout(() => dismiss(id), TOAST_DURATION_MS);
  };

  return { toasts, show, dismiss };
});
