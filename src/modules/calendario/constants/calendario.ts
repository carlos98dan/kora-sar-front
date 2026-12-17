import type { ResourceType } from "@/shared/interfaces/booking.interface";

export { BOOKING_STATUS_BADGE, RESOURCE_TYPE_META } from "@/shared/constants/booking";

export const TIMELINE_START_HOUR = 8;
export const TIMELINE_END_HOUR = 20;

export const RESOURCE_TYPES: ResourceType[] = ["sala", "salon", "computador", "cancha"];

export const CALENDAR_VIEW_OPTIONS = [
  { value: "dia", label: "Día" },
  { value: "semana", label: "Semana" },
  { value: "mes", label: "Mes" },
  { value: "anio", label: "Año" },
];
