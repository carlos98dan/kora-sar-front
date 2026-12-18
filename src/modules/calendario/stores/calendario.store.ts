import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { RESOURCE_TYPE_META } from "@/modules/calendario/constants/calendario";
import type {
  Booking,
  Resource,
  ResourceFilter,
} from "@/modules/calendario/interfaces/calendario.interface";
import { getOrganizationCalendar } from "@/shared/services/calendar.service";
import {
  formatIsoDate,
  formatWeekRange,
  shiftIsoDate,
  todayIsoDate,
  weekIsoDates,
} from "@/shared/utils/date";
import { useToastStore } from "@/stores/toast.store";

export type CalendarViewMode = "dia" | "semana";

export const useCalendarioStore = defineStore("calendario", () => {
  const resources = ref<Resource[]>([]);
  const bookings = ref<Booking[]>([]);
  const selectedDate = ref(todayIsoDate());
  const viewMode = ref<CalendarViewMode>("dia");
  const activeFilter = ref<ResourceFilter>("all");
  const isLoading = ref(false);

  const weekDates = computed(() => weekIsoDates(selectedDate.value));

  const dateLabel = computed(() =>
    viewMode.value === "semana"
      ? formatWeekRange(selectedDate.value)
      : formatIsoDate(selectedDate.value),
  );

  const filteredResources = computed(() =>
    activeFilter.value === "all"
      ? resources.value
      : resources.value.filter((resource) => resource.type === activeFilter.value),
  );

  const bookingsForDay = computed(() =>
    bookings.value.filter((booking) => booking.date === selectedDate.value),
  );

  /* Reservas del día ya filtradas por tipo de recurso; alimentan la agenda móvil. */
  const visibleBookingsForDay = computed(() => {
    const visibleIds = new Set(filteredResources.value.map((resource) => resource.id));
    return bookingsForDay.value.filter((booking) => visibleIds.has(booking.resourceId));
  });

  const bookingsForWeek = computed(() =>
    bookings.value.filter((booking) => weekDates.value.includes(booking.date)),
  );

  const filterOptions = computed(() => [
    { value: "all" as const, label: `Todos (${resources.value.length})` },
    ...Object.entries(RESOURCE_TYPE_META).map(([type, meta]) => ({
      value: type as ResourceFilter,
      label: meta.label,
      icon: meta.icon,
      count: resources.value.filter((resource) => resource.type === type).length,
    })),
  ]);

  const loadCalendar = async (organizationId: string): Promise<void> => {
    isLoading.value = true;

    try {
      const record = await getOrganizationCalendar(organizationId);
      resources.value = record.resources;
      bookings.value = record.bookings;
    } catch {
      useToastStore().show({
        variant: "error",
        title: "Error al cargar el calendario",
        message: "No fue posible cargar las reservas de tu organización. Inténtalo de nuevo.",
      });
    } finally {
      isLoading.value = false;
    }
  };

  /* Avanza un día en vista de día o una semana completa en vista semanal. */
  const shiftPeriod = (direction: -1 | 1): void => {
    const days = viewMode.value === "semana" ? 7 : 1;
    selectedDate.value = shiftIsoDate(selectedDate.value, direction * days);
  };

  /* Cambia de semana conservando el día de la semana seleccionado (navegación móvil). */
  const shiftWeek = (direction: -1 | 1): void => {
    selectedDate.value = shiftIsoDate(selectedDate.value, direction * 7);
  };

  const selectDate = (isoDate: string): void => {
    selectedDate.value = isoDate;
  };

  const setViewMode = (mode: CalendarViewMode): void => {
    viewMode.value = mode;
  };

  const setFilter = (filter: ResourceFilter): void => {
    activeFilter.value = filter;
  };

  return {
    resources,
    selectedDate,
    viewMode,
    activeFilter,
    isLoading,
    weekDates,
    dateLabel,
    filteredResources,
    bookingsForDay,
    visibleBookingsForDay,
    bookingsForWeek,
    filterOptions,
    loadCalendar,
    shiftPeriod,
    selectDate,
    shiftWeek,
    setViewMode,
    setFilter,
  };
});
