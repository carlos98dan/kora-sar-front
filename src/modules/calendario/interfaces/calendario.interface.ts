import type { Resource } from "@/shared/interfaces/booking.interface";

export type {
  Booking,
  BookingStatus,
  CalendarRecord,
  Resource,
  ResourceType,
} from "@/shared/interfaces/booking.interface";

export type ResourceFilter = "all" | Resource["type"];
