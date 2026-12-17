import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { Booking, Resource } from "@/shared/interfaces/booking.interface";
import type { BookingDetail } from "@/shared/interfaces/booking.interface";
import { getOrganizationCalendar } from "@/shared/services/calendar.service";
import { toBookingDetail } from "@/modules/reservas/utils/detail";
import { useToastStore } from "@/stores/toast.store";

export type ReservaStatusFilter = "all" | "confirmed" | "pending";

export const useReservaStore = defineStore("reservas", () => {
  const bookings = ref<Booking[]>([]);
  const resources = ref<Resource[]>([]);
  const loadedOrganizationId = ref<string | null>(null);
  const searchQuery = ref("");
  const statusFilter = ref<ReservaStatusFilter>("all");
  const isLoading = ref(false);

  const filteredBookings = computed<Booking[]>(() => {
    const query = searchQuery.value.trim().toLowerCase();

    return bookings.value
      .filter((booking) => statusFilter.value === "all" || booking.status === statusFilter.value)
      .filter((booking) => {
        if (!query) {
          return true;
        }

        const resourceName = resourceFor(booking.resourceId)?.name ?? "";
        return [booking.code, booking.title, booking.owner, resourceName]
          .some((field) => field.toLowerCase().includes(query));
      })
      .sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  });

  const resourceFor = (resourceId: string): Resource | undefined =>
    resources.value.find((resource) => resource.id === resourceId);

  const findBooking = (bookingId: string): Booking | undefined =>
    bookings.value.find((booking) => booking.id === bookingId);

  const detailFor = (bookingId: string): BookingDetail | null => {
    const booking = findBooking(bookingId);
    const resource = booking ? resourceFor(booking.resourceId) : undefined;

    return booking && resource ? toBookingDetail(booking, resource) : null;
  };

  const loadReservas = async (organizationId: string): Promise<void> => {
    if (loadedOrganizationId.value === organizationId) {
      return;
    }

    isLoading.value = true;

    try {
      const record = await getOrganizationCalendar(organizationId);
      resources.value = record.resources;
      bookings.value = record.bookings;
      loadedOrganizationId.value = organizationId;
    } catch {
      useToastStore().show({
        variant: "error",
        title: "Error al cargar las reservas",
        message: "No fue posible cargar las reservas de tu organización. Inténtalo de nuevo.",
      });
    } finally {
      isLoading.value = false;
    }
  };

  return {
    bookings,
    resources,
    searchQuery,
    statusFilter,
    isLoading,
    filteredBookings,
    resourceFor,
    detailFor,
    loadReservas,
  };
});
