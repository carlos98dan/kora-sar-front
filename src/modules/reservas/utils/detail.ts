import { RESOURCE_TYPE_META } from "@/shared/constants/booking";
import type {
  Booking,
  BookingDetail,
  Resource,
} from "@/shared/interfaces/booking.interface";
import { formatIsoDate } from "@/shared/utils/date";

export const toBookingDetail = (booking: Booking, resource: Resource): BookingDetail => ({
  code: booking.code,
  title: booking.title,
  description: booking.notes,
  status: booking.status,
  createdAtLabel: formatIsoDate(booking.createdAt),
  dateLabel: formatIsoDate(booking.date),
  timeLabel: `${booking.startTime} – ${booking.endTime}`,
  frequency: booking.frequency,
  resource: {
    name: resource.name,
    typeLabel: RESOURCE_TYPE_META[resource.type].label,
    icon: RESOURCE_TYPE_META[resource.type].icon,
    location: resource.location,
    capacity: resource.capacity,
  },
  equipment: booking.equipment,
  participants: booking.participants,
});
