<script setup lang="ts">
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import WeekBookingChip from "@/modules/calendario/components/WeekBookingChip.vue";
import { RESOURCE_TYPE_META } from "@/modules/calendario/constants/calendario";
import type { Booking, Resource } from "@/modules/calendario/interfaces/calendario.interface";

const props = defineProps<{
  resource: Resource;
  bookings: Booking[];
  days: string[];
  todayIso: string;
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const bookingsOn = (date: string): Booking[] =>
  props.bookings.filter((booking) => booking.date === date).sort((a, b) => a.startTime.localeCompare(b.startTime));
</script>

<template>
  <div class="grid grid-cols-[200px_repeat(7,minmax(0,1fr))] items-stretch">
    <div class="px-gutter-lg py-gutter-md border-r border-outline-variant flex items-center gap-gutter-sm min-w-0">
      <span class="w-8 h-8 rounded-md bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0">
        <MaterialIcon :name="RESOURCE_TYPE_META[props.resource.type].icon" size="15px" />
      </span>
      <div class="flex flex-col min-w-0">
        <span class="font-title text-title-md text-on-surface truncate">{{ props.resource.name }}</span>
        <span class="font-body text-body-sm text-on-surface-variant truncate">{{ props.resource.description }}</span>
      </div>
    </div>

    <div
      v-for="day in props.days"
      :key="day"
      :class="[
        'p-gutter-xs border-r border-outline-variant last:border-r-0 flex flex-col gap-gutter-xs',
        day === props.todayIso ? 'bg-primary-tint/30' : '',
      ]"
    >
      <WeekBookingChip
        v-for="booking in bookingsOn(day)"
        :key="booking.id"
        :booking="booking"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>
