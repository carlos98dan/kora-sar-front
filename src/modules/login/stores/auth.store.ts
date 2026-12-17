import { defineStore } from "pinia";
import { ref } from "vue";
import { login, requestPasswordReset } from "@/modules/login/services/auth.service";
import type { AuthUser, LoginCredentials } from "@/modules/login/interfaces/auth.interface";
import { useToastStore } from "@/stores/toast.store";

const SESSION_STORAGE_KEY = "kora-session";

interface StoredSession {
  token: string;
  user: AuthUser;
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

const writeStoredSession = (session: StoredSession, remember: boolean): void => {
  clearStoredSession();

  try {
    const storage = remember ? localStorage : sessionStorage;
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
  const isLoading = ref(false);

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
      writeStoredSession(
        { token: response.data.token, user: response.data.user },
        credentials.rememberSession,
      );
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

  const logout = (): void => {
    token.value = null;
    currentUser.value = null;
    clearStoredSession();
  };

  return {
    token,
    currentUser,
    isLoading,
    loginUser,
    sendPasswordReset,
    logout,
  };
});
