import { defineStore } from "pinia";
import { ref } from "vue";
import { login, requestPasswordReset } from "@/modules/login/services/auth.service";
import type { AuthUser, LoginCredentials } from "@/modules/login/interfaces/auth.interface";
import { useToastStore } from "@/stores/toast.store";

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(null);
  const currentUser = ref<AuthUser | null>(null);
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
