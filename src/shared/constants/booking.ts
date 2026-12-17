import type { BadgeTone } from "@/shared/interfaces/badge.interface";
import type {
  BookingStatus,
  ParticipantStatus,
  ResourceType,
} from "@/shared/interfaces/booking.interface";

export const RESOURCE_TYPE_META: Record<ResourceType, { label: string; icon: string }> = {
  sala: { label: "Sala de reunión", icon: "meeting_room" },
  salon: { label: "Salón de eventos", icon: "celebration" },
  computador: { label: "Computadores", icon: "laptop_mac" },
  cancha: { label: "Cancha deportiva", icon: "sports_soccer" },
};

export const BOOKING_STATUS_BADGE: Record<BookingStatus, { label: string; tone: BadgeTone }> = {
  confirmed: { label: "Confirmada", tone: "success" },
  pending: { label: "Pendiente", tone: "warning" },
};

export const PARTICIPANT_STATUS_BADGE: Record<ParticipantStatus, { label: string; tone: BadgeTone }> = {
  organizer: { label: "Organizador", tone: "primary" },
  confirmed: { label: "Confirmado", tone: "success" },
  pending: { label: "Pendiente", tone: "warning" },
};
