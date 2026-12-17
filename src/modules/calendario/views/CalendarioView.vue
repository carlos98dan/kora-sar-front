<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { useCalendarioStore } from "@/modules/calendario/stores/calendario.store";
import CalendarHeader from "@/modules/calendario/components/CalendarHeader.vue";
import ResourceTimeline from "@/modules/calendario/components/ResourceTimeline.vue";
import ResourceTypeFilter from "@/modules/calendario/components/ResourceTypeFilter.vue";
import type { ResourceFilter } from "@/modules/calendario/interfaces/calendario.interface";

const router = useRouter();
const authStore = useAuthStore();
const calendarioStore = useCalendarioStore();

const view = ref("dia");

const activeFilter = computed<ResourceFilter>({
  get: () => calendarioStore.activeFilter,
  set: (filter) => calendarioStore.setFilter(filter),
});

const openBooking = (bookingId: string): void => {
  router.push({ name: "reserva-detalle", params: { id: bookingId } });
};

onMounted(() => {
  const organizationId = authStore.currentUser?.organizationId;

  if (organizationId) {
    calendarioStore.loadCalendar(organizationId);
  }
});
</script>

<template>
  <div class="mx-auto max-w-6xl p-gutter-xl flex flex-col gap-gutter-xl">
    <CalendarHeader
      v-model:view="view"
      :date-label="calendarioStore.dateLabel"
      @previous="calendarioStore.shiftDate(-1)"
      @next="calendarioStore.shiftDate(1)"
    />

    <ResourceTypeFilter v-model="activeFilter" :options="calendarioStore.filterOptions" />

    <p v-if="calendarioStore.isLoading" class="font-body text-body-md text-on-surface-variant">
      Cargando calendario...
    </p>

    <ResourceTimeline
      v-else
      :resources="calendarioStore.filteredResources"
      :bookings="calendarioStore.bookingsForDay"
      @select="openBooking"
    />
  </div>
</template>
