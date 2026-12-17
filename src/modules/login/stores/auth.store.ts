import { defineStore } from "pinia";
import { ref } from "vue";
import { login, requestPasswordReset } from "@/modules/login/services/auth.service";
import type { AuthUser, LoginCredentials } from "@/modules/login/interfaces/auth.interface";
import { useToastStore } from "@/stores/toast.store";

export const useAuthStore = defineStore("auth", () => {
  const token = ref<string | null>(null);
  const currentUser = ref<AuthUser | null>(null);
  const isLoading = ref(false);

  const loginUser = async (credentials: LoginCredentials): Promise<boolean> => {
    const toastStore = useToastStore();
    isLoading.value = true;

    try {
      const response = await login(credentials);
      token.value = response.token;
      currentUser.value = response.user;
      return true;
    } catch {
      toastStore.show({
        variant: "error",
        title: "Error al iniciar sesión",
        message: "No fue posible iniciar sesión. Verifica tus datos e inténtalo de nuevo.",
      });
      return false;
    } finally {
      isLoading.value = false;
    }
  };

  const sendPasswordReset = async (email: string): Promise<boolean> => {
    isLoading.value = true;

    try {
      await requestPasswordReset({ email });
      useToastStore().show({
        variant: "success",
        title: "Enlace enviado",
        message: "Revisa tu bandeja de entrada para continuar con el cambio de contraseña.",
      });
      return true;
    } catch {
      useToastStore().show({
        variant: "error",
        title: "Error al enviar el enlace",
        message: "No fue posible enviar el enlace. Inténtalo de nuevo.",
      });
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
