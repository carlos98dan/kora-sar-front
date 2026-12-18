<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { useCalendarioStore, type CalendarViewMode } from "@/modules/calendario/stores/calendario.store";
import CalendarHeader from "@/modules/calendario/components/CalendarHeader.vue";
import AgendaList from "@/modules/calendario/components/AgendaList.vue";
import DayStrip from "@/modules/calendario/components/DayStrip.vue";
import ResourceTimeline from "@/modules/calendario/components/ResourceTimeline.vue";
import ResourceTypeFilter from "@/modules/calendario/components/ResourceTypeFilter.vue";
import WeekTimeline from "@/modules/calendario/components/WeekTimeline.vue";
import type { ResourceFilter } from "@/modules/calendario/interfaces/calendario.interface";
import { formatWeekRange } from "@/shared/utils/date";

const router = useRouter();
const authStore = useAuthStore();
const calendarioStore = useCalendarioStore();

const isWeekView = computed(() => calendarioStore.viewMode === "semana");

const view = computed<string>({
  get: () => calendarioStore.viewMode,
  set: (mode) => calendarioStore.setViewMode(mode as CalendarViewMode),
});

const activeFilter = computed<ResourceFilter>({
  get: () => calendarioStore.activeFilter,
  set: (filter) => calendarioStore.setFilter(filter),
});

const headerSubtitle = computed(() =>
  isWeekView.value
    ? "Resumen de ocupación de lunes a domingo"
    : "Disponibilidad y reservas por franja horaria",
);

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
      :subtitle="headerSubtitle"
      :previous-label="isWeekView ? 'Semana anterior' : 'Día anterior'"
      :next-label="isWeekView ? 'Semana siguiente' : 'Día siguiente'"
      @previous="calendarioStore.shiftPeriod(-1)"
      @next="calendarioStore.shiftPeriod(1)"
    />

    <ResourceTypeFilter v-model="activeFilter" :options="calendarioStore.filterOptions" />

    <p v-if="calendarioStore.isLoading" class="font-body text-body-md text-on-surface-variant">
      Cargando calendario...
    </p>

    <template v-else>
      <div class="hidden md:block">
        <WeekTimeline
          v-if="isWeekView"
          :resources="calendarioStore.filteredResources"
          :bookings="calendarioStore.bookingsForWeek"
          :days="calendarioStore.weekDates"
          @select="openBooking"
        />

        <ResourceTimeline
          v-else
          :resources="calendarioStore.filteredResources"
          :bookings="calendarioStore.bookingsForDay"
          @select="openBooking"
        />
      </div>

      <div class="flex flex-col gap-gutter-lg md:hidden">
        <DayStrip
          :days="calendarioStore.weekDates"
          :selected-date="calendarioStore.selectedDate"
          :week-label="formatWeekRange(calendarioStore.selectedDate)"
          @select="calendarioStore.selectDate($event)"
          @previous-week="calendarioStore.shiftWeek(-1)"
          @next-week="calendarioStore.shiftWeek(1)"
        />

        <AgendaList
          :bookings="calendarioStore.visibleBookingsForDay"
          :resources="calendarioStore.filteredResources"
          @select="openBooking"
        />
      </div>
    </template>
  </div>
</template>
