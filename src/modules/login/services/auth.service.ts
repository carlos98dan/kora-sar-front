import { mockApi } from "@/services/api";
import type { ApiResponse } from "@/shared/interfaces/api-response.interface";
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
export const login = async (credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> => {
  await waitForRequest();

  const { data: usersResponse } = await mockApi.get<ApiResponse<MockUser[]>>("/auth/users.json");
  const email = credentials.email.trim().toLowerCase();
  const user = (usersResponse.data ?? []).find(
    (item) => item.email === email && item.password === credentials.password,
  );

  if (!user) {
    return {
      status: "error",
      message: "Correo o contraseña incorrectos.",
      data: null,
      meta: null,
      errors: null,
    };
  }

  return {
    status: "success",
    message: "Sesión iniciada correctamente.",
    data: {
      token: user.token,
      user: {
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        organizationId: user.organizationId,
      },
    },
    meta: null,
    errors: null,
  };
};

export const requestPasswordReset = async (
  _payload: PasswordResetRequest,
): Promise<ApiResponse<null>> => {
  await waitForRequest();

  const { data } = await mockApi.get<ApiResponse<null>>("/auth/password-reset.json");
  return data;
};
