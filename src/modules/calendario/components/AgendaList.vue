<script setup lang="ts">
import { computed } from "vue";
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import { BOOKING_STATUS_BADGE } from "@/shared/constants/booking";
import type { Booking, Resource } from "@/shared/interfaces/booking.interface";

const props = defineProps<{
  bookings: Booking[];
  resources: Resource[];
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const resourceNames = computed(() => new Map(props.resources.map((resource) => [resource.id, resource.name])));

const sortedBookings = computed(() =>
  [...props.bookings].sort((a, b) => a.startTime.localeCompare(b.startTime)),
);
</script>

<template>
  <section aria-label="Agenda del día" class="flex flex-col gap-gutter-md">
    <p v-if="sortedBookings.length === 0" class="font-body text-body-md text-on-surface-variant text-center py-gutter-xl">
      No hay reservas para este día.
    </p>

    <button
      v-for="booking in sortedBookings"
      :key="booking.id"
      type="button"
      class="w-full p-gutter-lg rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-sm text-left cursor-pointer hover:bg-surface-container-low transition-colors duration-state-change"
      @click="emit('select', booking.id)"
    >
      <div class="flex items-center justify-between gap-gutter-sm">
        <span class="font-mono text-mono-md text-primary tabular-nums">
          {{ booking.startTime }} – {{ booking.endTime }}
        </span>
        <AppBadge :tone="BOOKING_STATUS_BADGE[booking.status].tone">
          {{ BOOKING_STATUS_BADGE[booking.status].label }}
        </AppBadge>
      </div>

      <h2 class="font-title text-title-md text-on-surface">{{ booking.title }}</h2>

      <div class="flex items-center justify-between gap-gutter-sm text-on-surface-variant">
        <span class="font-body text-body-sm truncate">{{ booking.owner }}</span>
        <span class="font-body text-body-sm truncate">{{ resourceNames.get(booking.resourceId) }}</span>
      </div>
    </button>
  </section>
</template>
