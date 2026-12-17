import type { BadgeTone } from "@/shared/interfaces/badge.interface";
import type { OrganizationStatus } from "@/modules/organizaciones/interfaces/organizacion.interface";
import type { DataTableColumn } from "@/shared/interfaces/data-table.interface";
import type { StatCardItem, StatTone } from "@/shared/interfaces/stat-card.interface";

export type OrganizationMetricKey = "organizations" | "users" | "reservations";

export interface OrganizationMetricDefinition extends Omit<StatCardItem, "value"> {
  key: OrganizationMetricKey;
  tone: StatTone;
}

export const ORGANIZATION_METRIC_DEFINITIONS: OrganizationMetricDefinition[] = [
  {
    key: "organizations",
    label: "Organizaciones",
    detail: "Tenants registrados",
    icon: "corporate_fare",
    tone: "primary",
  },
  {
    key: "users",
    label: "Usuarios registrados",
    detail: "Entre todas las organizaciones",
    icon: "group",
    tone: "success",
  },
  {
    key: "reservations",
    label: "Reservas del mes",
    detail: "Mes en curso",
    icon: "event_available",
    tone: "warning",
  },
];

export const ORGANIZATION_STATUS_BADGE: Record<OrganizationStatus, { label: string; tone: BadgeTone }> = {
  active: { label: "Activo", tone: "success" },
  trial: { label: "Prueba", tone: "warning" },
};

export const ORGANIZATION_ICON = "corporate_fare";

export const ORGANIZATION_TABLE_COLUMNS: DataTableColumn[] = [
  { key: "organization", label: "Organización" },
  { key: "admin", label: "Administrador" },
  { key: "users", label: "Usuarios" },
  { key: "status", label: "Estado" },
];
