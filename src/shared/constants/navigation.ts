import type { NavigationItem } from "@/shared/interfaces/navigation.interface";

/* Los elementos sin "to" corresponden a módulos aún no creados. */
export const SIDEBAR_NAVIGATION: NavigationItem[] = [
  { label: "Calendario", icon: "calendar_month", to: "/calendario" },
  { label: "Recursos", icon: "category" },
  { label: "Tipos de recurso", icon: "tune" },
  { label: "Reservas", icon: "event_available" },
  { label: "Usuarios y roles", icon: "group" },
  { label: "Reportes", icon: "bar_chart" },
  { label: "Configuración", icon: "settings" },
];
