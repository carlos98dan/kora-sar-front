<script setup lang="ts">
import { computed } from "vue";
import type { Booking } from "@/modules/calendario/interfaces/calendario.interface";

const props = defineProps<{
  booking: Booking;
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const statusClasses = computed(() =>
  props.booking.status === "confirmed"
    ? "bg-success-container border-success text-on-success-container"
    : "bg-warning-container border-warning text-on-warning-container",
);
</script>

<template>
  <button
    type="button"
    :class="[
      'w-full flex flex-col gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md border text-left cursor-pointer overflow-hidden hover:opacity-90 transition-opacity duration-state-change',
      statusClasses,
    ]"
    @click="emit('select', props.booking.id)"
  >
    <span class="font-mono text-mono-sm tabular-nums truncate">{{ props.booking.startTime }}</span>
    <span class="font-label text-label-sm truncate max-w-full">{{ props.booking.title }}</span>
  </button>
</template>
