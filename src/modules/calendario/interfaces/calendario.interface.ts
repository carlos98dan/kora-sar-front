import type { Booking, Resource } from "@/shared/interfaces/booking.interface";

export type { Booking, BookingStatus, Resource, ResourceType } from "@/shared/interfaces/booking.interface";

export type ResourceFilter = "all" | Resource["type"];

export interface CalendarRecord {
  organizationId: string;
  resources: Resource[];
  bookings: Booking[];
}
