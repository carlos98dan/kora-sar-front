export interface LoginCredentials {
  email: string;
  password: string;
  rememberSession: boolean;
}

import type { UserRole } from "@/shared/interfaces/role.interface";

export interface AuthUser {
  firstName: string;
  lastName: string;
  role: UserRole;
  organizationId: string | null;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface PasswordResetRequest {
  email: string;
}

export interface MockUser extends AuthUser {
  email: string;
  password: string;
  token: string;
}

export type AuthMode = "login" | "forgot";

export type AuthStage = "idle" | "expanding" | "authenticated";
