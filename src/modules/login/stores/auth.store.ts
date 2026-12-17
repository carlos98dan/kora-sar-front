import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { login, requestPasswordReset } from "@/modules/login/services/auth.service";
import type { AuthUser, LoginCredentials } from "@/modules/login/interfaces/auth.interface";
import { useToastStore } from "@/stores/toast.store";

const SESSION_STORAGE_KEY = "kora-session";

interface StoredSession {
  token: string;
  user: AuthUser;
  originalUser: AuthUser | null;
  impersonatedOrganization: string | null;
  remember: boolean;
}

const readStoredSession = (): StoredSession | null => {
  for (const storage of [localStorage, sessionStorage]) {
    try {
      const raw = storage.getItem(SESSION_STORAGE_KEY);

      if (raw) {
        return JSON.parse(raw) as StoredSession;
      }
    } catch {
      // Almacenamiento no disponible o dato corrupto: se trata como sin sesión
    }
  }

  return null;
};

const writeStoredSession = (session: StoredSession): void => {
  clearStoredSession();

  try {
    const storage = session.remember ? localStorage : sessionStorage;
    storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Sin almacenamiento la sesión solo dura hasta recargar
  }
};

const clearStoredSession = (): void => {
  for (const storage of [localStorage, sessionStorage]) {
    try {
      storage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Almacenamiento no disponible: nada que limpiar
    }
  }
};

export const useAuthStore = defineStore("auth", () => {
  const storedSession = readStoredSession();

  const token = ref<string | null>(storedSession?.token ?? null);
  const currentUser = ref<AuthUser | null>(storedSession?.user ?? null);
  const originalUser = ref<AuthUser | null>(storedSession?.originalUser ?? null);
  const impersonatedOrganization = ref<string | null>(storedSession?.impersonatedOrganization ?? null);
  const rememberSession = ref<boolean>(storedSession?.remember ?? false);
  const isLoading = ref(false);

  const isImpersonating = computed(() => originalUser.value !== null);
  const isReadOnly = computed(() => isImpersonating.value);

  const persistSession = (): void => {
    if (!token.value || !currentUser.value) {
      clearStoredSession();
      return;
    }

    writeStoredSession({
      token: token.value,
      user: currentUser.value,
      originalUser: originalUser.value,
      impersonatedOrganization: impersonatedOrganization.value,
      remember: rememberSession.value,
    });
  };

  const showLoginError = (): void => {
    useToastStore().show({
      variant: "error",
      title: "Error al iniciar sesión",
      message: "No fue posible iniciar sesión. Verifica tus datos e inténtalo de nuevo.",
    });
  };

  const showResetError = (): void => {
    useToastStore().show({
      variant: "error",
      title: "Error al enviar el enlace",
      message: "No fue posible enviar el enlace. Inténtalo de nuevo.",
    });
  };

  const loginUser = async (credentials: LoginCredentials): Promise<boolean> => {
    isLoading.value = true;

    try {
      const response = await login(credentials);

      if (response.status === "error" || !response.data) {
        showLoginError();
        return false;
      }

      token.value = response.data.token;
      currentUser.value = response.data.user;
      originalUser.value = null;
      impersonatedOrganization.value = null;
      rememberSession.value = credentials.rememberSession;
      persistSession();
      return true;
    } catch {
      showLoginError();
      return false;
    } finally {
      isLoading.value = false;
    }
  };

  const sendPasswordReset = async (email: string): Promise<boolean> => {
    isLoading.value = true;

    try {
      const response = await requestPasswordReset({ email });

      if (response.status === "error") {
        showResetError();
        return false;
      }

      useToastStore().show({
        variant: "success",
        title: "Enlace enviado",
        message: "Revisa tu bandeja de entrada para continuar con el cambio de contraseña.",
      });
      return true;
    } catch {
      showResetError();
      return false;
    } finally {
      isLoading.value = false;
    }
  };

  /* El super administrador conserva su identidad y ve el contexto de la organización en solo lectura. */
  const startImpersonation = (organizationId: string, organizationName: string): void => {
    if (!currentUser.value || currentUser.value.role !== "super_admin") {
      return;
    }

    originalUser.value = currentUser.value;
    currentUser.value = { ...currentUser.value, role: "admin", organizationId };
    impersonatedOrganization.value = organizationName;
    persistSession();
  };

  /* Regresa a la sesión original del super administrador. */
  const stopImpersonation = (): void => {
    if (!originalUser.value) {
      return;
    }

    currentUser.value = originalUser.value;
    originalUser.value = null;
    impersonatedOrganization.value = null;
    persistSession();
  };

  const logout = (): void => {
    token.value = null;
    currentUser.value = null;
    originalUser.value = null;
    impersonatedOrganization.value = null;
    clearStoredSession();
  };

  return {
    token,
    currentUser,
    isLoading,
    isImpersonating,
    isReadOnly,
    impersonatedOrganization,
    loginUser,
    sendPasswordReset,
    startImpersonation,
    stopImpersonation,
    logout,
  };
});
