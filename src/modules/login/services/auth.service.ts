import { mockApi } from "@/services/api";
import type {
  LoginCredentials,
  LoginResponse,
  MockUser,
  PasswordResetRequest,
} from "@/modules/login/interfaces/auth.interface";

const SIMULATED_REQUEST_DELAY_MS = 800;

const waitForRequest = (): Promise<void> =>
  new Promise((resolve) => window.setTimeout(resolve, SIMULATED_REQUEST_DELAY_MS));

/* Temporal: las peticiones leen archivos JSON locales de public/mock hasta que exista el backend. */
export const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  await waitForRequest();

  const { data: users } = await mockApi.get<MockUser[]>("/auth/users.json");
  const email = credentials.email.trim().toLowerCase();
  const user = users.find(
    (item) => item.email === email && item.password === credentials.password,
  );

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  return {
    token: user.token,
    user: {
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      organizationId: user.organizationId,
    },
  };
};

export const requestPasswordReset = async (_payload: PasswordResetRequest): Promise<void> => {
  await waitForRequest();
  await mockApi.get("/auth/password-reset.json");
};
