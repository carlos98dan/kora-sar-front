export type ResourceType = "sala" | "salon" | "computador" | "cancha";

export type BookingStatus = "confirmed" | "pending";

export type ParticipantStatus = "organizer" | "confirmed" | "pending";

export interface Resource {
  id: string;
  name: string;
  description: string;
  type: ResourceType;
  location: string;
  capacity: number;
}

export interface Participant {
  name: string;
  email: string;
  status: ParticipantStatus;
}

export interface Booking {
  id: string;
  code: string;
  resourceId: string;
  date: string;
  startTime: string;
  endTime: string;
  title: string;
  owner: string;
  status: BookingStatus;
  notes: string;
  createdAt: string;
  frequency: string;
  equipment: string[];
  participants: Participant[];
}

export interface BookingDetailResource {
  name: string;
  typeLabel: string;
  icon: string;
  location: string;
  capacity: number;
}

/* Datos ya preparados para mostrar el detalle de una reserva. */
export interface BookingDetail {
  code: string;
  title: string;
  description: string;
  status: BookingStatus;
  createdAtLabel: string;
  dateLabel: string;
  timeLabel: string;
  frequency: string;
  resource: BookingDetailResource;
  equipment: string[];
  participants: Participant[];
}

export interface CalendarRecord {
  organizationId: string;
  resources: Resource[];
  bookings: Booking[];
}
