<script setup lang="ts">
import { computed } from "vue";
import WeekResourceRow from "@/modules/calendario/components/WeekResourceRow.vue";
import type { Booking, Resource } from "@/modules/calendario/interfaces/calendario.interface";
import { dayOfMonth, todayIsoDate, weekdayShortLabel } from "@/shared/utils/date";

const props = defineProps<{
  resources: Resource[];
  bookings: Booking[];
  days: string[];
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const todayIso = todayIsoDate();

const headerDays = computed(() =>
  props.days.map((day) => ({ iso: day, weekday: weekdayShortLabel(day), dayNumber: dayOfMonth(day) })),
);

const bookingsFor = (resourceId: string): Booking[] =>
  props.bookings.filter((booking) => booking.resourceId === resourceId);
</script>

<template>
  <section
    aria-label="Matriz semanal de recursos"
    class="rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden"
  >
    <div class="overflow-x-auto">
      <div class="min-w-[960px]">
        <div class="grid grid-cols-[200px_repeat(7,minmax(0,1fr))] bg-surface-container-low border-b border-outline-variant">
          <div class="px-gutter-lg py-gutter-md border-r border-outline-variant flex items-center">
            <span class="font-label text-label-md text-on-surface-variant">Recurso</span>
          </div>

          <div
            v-for="day in headerDays"
            :key="day.iso"
            :class="[
              'py-gutter-sm px-gutter-sm border-r border-outline-variant last:border-r-0 flex flex-col items-center',
              day.iso === todayIso ? 'bg-primary-tint' : '',
            ]"
          >
            <span :class="['font-label text-label-md', day.iso === todayIso ? 'text-on-primary-tint' : 'text-on-surface-variant']">
              {{ day.iso === todayIso ? `${day.weekday} • Hoy` : day.weekday }}
            </span>
            <span :class="['font-mono text-mono-md tabular-nums', day.iso === todayIso ? 'text-on-primary-tint' : 'text-on-surface']">
              {{ day.dayNumber }}
            </span>
          </div>
        </div>

        <div v-if="props.resources.length > 0" class="divide-y divide-outline-variant">
          <WeekResourceRow
            v-for="resource in props.resources"
            :key="resource.id"
            :resource="resource"
            :bookings="bookingsFor(resource.id)"
            :days="props.days"
            :today-iso="todayIso"
            @select="emit('select', $event)"
          />
        </div>

        <p v-else class="px-gutter-lg py-gutter-xl font-body text-body-md text-on-surface-variant text-center">
          No hay recursos para este filtro.
        </p>
      </div>
    </div>
  </section>
</template>
