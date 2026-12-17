import type { NavigationItem } from "@/shared/interfaces/navigation.interface";

export const SIDEBAR_NAVIGATION: NavigationItem[] = [
  { label: "Calendario", icon: "calendar_month", to: "/calendario" },
  { label: "Recursos", icon: "category", to: "/recursos" },
  { label: "Tipos de recurso", icon: "tune", to: "/tipos-recurso" },
  { label: "Reservas", icon: "event_available", to: "/reservas" },
  { label: "Usuarios y roles", icon: "group", to: "/usuarios-roles" },
  { label: "Reportes", icon: "bar_chart", to: "/reportes" },
  { label: "Configuración", icon: "settings", to: "/configuracion" },
];
