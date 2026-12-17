import type {
  ModuleLauncherItem,
  SummaryStatDefinition,
} from "@/modules/inicio/interfaces/inicio.interface";

export const SUMMARY_STAT_DEFINITIONS: SummaryStatDefinition[] = [
  {
    key: "reservasActivas",
    label: "Reservas activas hoy",
    detail: "Sesiones en curso en este momento",
    icon: "event_available",
    tone: "primary",
  },
  {
    key: "recursosDisponibles",
    label: "Recursos disponibles",
    detail: "Disponibilidad operativa actual",
    icon: "check_circle",
    tone: "success",
  },
  {
    key: "solicitudesPendientes",
    label: "Solicitudes por revisar",
    detail: "Pendientes de aprobación",
    icon: "pending_actions",
    tone: "warning",
  },
];

export const MODULE_LAUNCHER_ITEMS: ModuleLauncherItem[] = [
  {
    title: "Calendario",
    description: "Consulta la agenda diaria, semanal, mensual y anual de todos los espacios.",
    icon: "calendar_month",
    to: "/calendario",
    tone: "primary",
    roles: ["admin", "user"],
  },
  {
    title: "Reservas",
    description: "Revisa solicitudes, aprueba horarios y registra nuevas reservas sin conflictos.",
    icon: "event_available",
    to: "/reservas",
    tone: "primary",
    roles: ["admin", "user"],
  },
  {
    title: "Recursos",
    description: "Administra salas, equipos, laboratorios y su estado de disponibilidad.",
    icon: "category",
    to: "/recursos",
    tone: "primary",
    roles: ["admin"],
  },
  {
    title: "Tipos de recurso",
    description: "Define categorías, campos personalizados y reglas de uso por tipo de espacio.",
    icon: "tune",
    to: "/tipos-recurso",
    tone: "secondary",
    roles: ["admin"],
  },
  {
    title: "Usuarios y roles",
    description: "Gestiona miembros de la organización, invita colaboradores y asigna permisos.",
    icon: "group",
    to: "/usuarios-roles",
    tone: "secondary",
    roles: ["admin"],
  },
  {
    title: "Reportes",
    description: "Analiza ocupación por categoría, horas reservadas y tasa de cancelaciones.",
    icon: "bar_chart",
    to: "/reportes",
    tone: "secondary",
    roles: ["admin"],
  },
];
