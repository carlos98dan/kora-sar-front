import type { NavigationMenu } from "@/shared/interfaces/navigation.interface";
import type { UserRole } from "@/shared/interfaces/role.interface";

export const NAVIGATION_BY_ROLE: Record<UserRole, NavigationMenu> = {
  admin: {
    subtitle: "Gestión de reservas",
    homeTo: "/",
    items: [
      { label: "Calendario", icon: "calendar_month", to: "/calendario" },
      { label: "Recursos", icon: "category", to: "/recursos" },
      { label: "Tipos de recurso", icon: "tune", to: "/tipos-recurso" },
      { label: "Reservas", icon: "event_available", to: "/reservas" },
      { label: "Usuarios y roles", icon: "group", to: "/usuarios-roles" },
      { label: "Reportes", icon: "bar_chart", to: "/reportes" },
      { label: "Configuración", icon: "settings", to: "/configuracion" },
    ],
  },
  user: {
    subtitle: "Portal de reservas",
    homeTo: "/",
    items: [
      { label: "Calendario", icon: "calendar_month", to: "/calendario" },
      { label: "Reservas", icon: "event_available", to: "/reservas" },
    ],
  },
  super_admin: {
    subtitle: "Super Administrador",
    homeTo: "/organizaciones",
    items: [{ label: "Organizaciones", icon: "corporate_fare", to: "/organizaciones" }],
  },
};
