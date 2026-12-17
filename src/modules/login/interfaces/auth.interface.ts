export interface LoginCredentials {
  email: string;
  password: string;
  rememberSession: boolean;
}

export interface AuthUser {
  firstName: string;
  lastName: string;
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
