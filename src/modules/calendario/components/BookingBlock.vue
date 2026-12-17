<script setup lang="ts">
import { computed } from "vue";
import type { Booking } from "@/modules/calendario/interfaces/calendario.interface";
import { bookingLeftPercent, bookingWidthPercent } from "@/modules/calendario/utils/timeline";

const props = defineProps<{
  booking: Booking;
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const positionStyle = computed(() => ({
  left: `${bookingLeftPercent(props.booking.startTime)}%`,
  width: `${bookingWidthPercent(props.booking.startTime, props.booking.endTime)}%`,
}));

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
      'absolute top-2 bottom-2 flex flex-col justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-md border text-left cursor-pointer overflow-hidden transition-opacity duration-state-change hover:opacity-90',
      statusClasses,
    ]"
    :style="positionStyle"
    @click="emit('select', props.booking.id)"
  >
    <span class="font-label text-label-md truncate max-w-full">{{ props.booking.title }}</span>
    <span class="font-mono text-mono-sm tabular-nums truncate">
      {{ props.booking.startTime }}–{{ props.booking.endTime }}
    </span>
  </button>
</template>
