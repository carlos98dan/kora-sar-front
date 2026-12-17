import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { RESOURCE_TYPE_META } from "@/modules/calendario/constants/calendario";
import type {
  Booking,
  Resource,
  ResourceFilter,
} from "@/modules/calendario/interfaces/calendario.interface";
import { getCalendarRecord } from "@/modules/calendario/services/calendario.service";
import { formatIsoDate, shiftIsoDate, todayIsoDate } from "@/shared/utils/date";
import { useToastStore } from "@/stores/toast.store";

export const useCalendarioStore = defineStore("calendario", () => {
  const resources = ref<Resource[]>([]);
  const bookings = ref<Booking[]>([]);
  const selectedDate = ref(todayIsoDate());
  const activeFilter = ref<ResourceFilter>("all");
  const isLoading = ref(false);

  const dateLabel = computed(() => formatIsoDate(selectedDate.value));

  const filteredResources = computed(() =>
    activeFilter.value === "all"
      ? resources.value
      : resources.value.filter((resource) => resource.type === activeFilter.value),
  );

  const bookingsForDay = computed(() =>
    bookings.value.filter((booking) => booking.date === selectedDate.value),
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
      const record = await getCalendarRecord(organizationId);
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

  const shiftDate = (days: number): void => {
    selectedDate.value = shiftIsoDate(selectedDate.value, days);
  };

  const setFilter = (filter: ResourceFilter): void => {
    activeFilter.value = filter;
  };

  return {
    resources,
    selectedDate,
    activeFilter,
    isLoading,
    dateLabel,
    filteredResources,
    bookingsForDay,
    filterOptions,
    loadCalendar,
    shiftDate,
    setFilter,
  };
});
