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
