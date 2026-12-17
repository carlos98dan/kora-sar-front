import type { StatCardItem } from "@/shared/interfaces/stat-card.interface";
import type { UserRole } from "@/shared/interfaces/role.interface";

export type LauncherTone = "primary" | "secondary";

export interface ModuleLauncherItem {
  title: string;
  description: string;
  icon: string;
  to: string;
  tone: LauncherTone;
  roles: UserRole[];
}

export type DashboardValueKey = "reservasActivas" | "recursosDisponibles" | "solicitudesPendientes";

export type DashboardValues = Record<DashboardValueKey, string>;

export interface DashboardRecord {
  organizationId: string;
  values: DashboardValues;
}

export interface SummaryStatDefinition extends Omit<StatCardItem, "value"> {
  key: DashboardValueKey;
}
