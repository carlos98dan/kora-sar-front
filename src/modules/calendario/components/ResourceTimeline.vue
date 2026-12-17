<script setup lang="ts">
import { computed } from "vue";
import ResourceTimelineRow from "@/modules/calendario/components/ResourceTimelineRow.vue";
import TimelineHeader from "@/modules/calendario/components/TimelineHeader.vue";
import type { Booking, Resource } from "@/modules/calendario/interfaces/calendario.interface";
import { timelineHours } from "@/modules/calendario/utils/timeline";

const props = defineProps<{
  resources: Resource[];
  bookings: Booking[];
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const hours = timelineHours();

const bookingsFor = (resourceId: string): Booking[] =>
  props.bookings.filter((booking) => booking.resourceId === resourceId);

const hasResources = computed(() => props.resources.length > 0);
</script>

<template>
  <section
    aria-label="Línea de tiempo de recursos"
    class="rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden"
  >
    <div class="overflow-x-auto">
      <div class="min-w-[940px]">
        <TimelineHeader :hours="hours" />

        <div v-if="hasResources" class="divide-y divide-outline-variant">
          <ResourceTimelineRow
            v-for="resource in props.resources"
            :key="resource.id"
            :resource="resource"
            :bookings="bookingsFor(resource.id)"
            :hour-count="hours.length"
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
