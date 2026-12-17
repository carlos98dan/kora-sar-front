<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import type { AuthMode, LoginCredentials } from "@/modules/login/interfaces/auth.interface";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { useLoginTransitionStore } from "@/modules/login/stores/login-transition.store";
import AuthSwitchPanel from "@/modules/login/components/AuthSwitchPanel.vue";
import ForgotPasswordForm from "@/modules/login/components/ForgotPasswordForm.vue";
import LoginForm from "@/modules/login/components/LoginForm.vue";
import AppButton from "@/shared/components/button/AppButton.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import type { OverlayFrame } from "@/modules/login/interfaces/login-transition.interface";

const CARD_RADIUS_PX = 16;

const router = useRouter();
const authStore = useAuthStore();
const transitionStore = useLoginTransitionStore();

const shellRef = ref<HTMLElement | null>(null);
const mode = ref<AuthMode>("login");
const resetEmail = ref("");
const isLoginTransition = ref(false);
const isLogoutTransition = ref(transitionStore.isLoggingOut);
const arePanelsHidden = computed(() => isLoginTransition.value || isLogoutTransition.value);

const frameFromRect = (rect: DOMRect): OverlayFrame => ({
  top: rect.top,
  left: rect.left,
  width: rect.width,
  height: rect.height,
  radius: CARD_RADIUS_PX,
});

onMounted(() => {
  if (!transitionStore.isLoggingOut || !shellRef.value) {
    isLogoutTransition.value = false;
    return;
  }

  const panelRect = shellRef.value
    .querySelector('aside[aria-label="Panel visual interactivo"]')
    ?.getBoundingClientRect();
  const target = panelRect ?? shellRef.value.getBoundingClientRect();

  transitionStore.collapseTo(frameFromRect(target), () => {
    isLogoutTransition.value = false;
  });
});

const isForgot = computed(() => mode.value === "forgot");

const loginPanelClasses = computed(() => {
  if (isForgot.value) {
    return "opacity-0 -translate-x-4 pointer-events-none";
  }

  return arePanelsHidden.value ? "opacity-0 scale-95 pointer-events-none" : "opacity-100";
});

const handleResetPassword = async (email: string): Promise<void> => {
  const isSent = await authStore.sendPasswordReset(email);

  if (isSent) {
    resetEmail.value = "";
  }
};

const handleLogin = async (credentials: LoginCredentials): Promise<void> => {
  const isLoggedIn = await authStore.loginUser(credentials);

  if (!isLoggedIn) {
    return;
  }

  const shellRect = shellRef.value?.getBoundingClientRect();
  const navigateToInicio = (): Promise<unknown> => router.push({ name: "inicio" });

  if (!shellRect) {
    await navigateToInicio();
    return;
  }

  const panelRect = shellRef.value
    ?.querySelector('aside[aria-label="Panel visual interactivo"]')
    ?.getBoundingClientRect();

  isLoginTransition.value = true;
  transitionStore.start(
    authStore.currentUser?.firstName ?? "",
    frameFromRect(panelRect ?? (shellRect as DOMRect)),
    frameFromRect(shellRect as DOMRect),
    navigateToInicio,
  );
};
</script>

<template>
  <div
    ref="shellRef"
    class="relative w-full max-w-5xl min-h-[660px] rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden grid grid-cols-2"
  >
    <!-- Panel izquierdo: inicio de sesión -->
    <section
      aria-label="Formulario de inicio de sesión"
      :aria-hidden="isForgot"
      class="relative z-10 p-section flex flex-col justify-between gap-gutter-xl transition-all duration-500 ease-out"
      :class="loginPanelClasses"
    >
      <header class="flex items-center gap-gutter-md">
        <div class="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
          <MaterialIcon name="calendar_view_week" size="18px" />
        </div>
        <div class="flex flex-col">
          <span class="font-title text-title-md text-on-surface">Kora SAR</span>
          <span class="font-body text-body-sm text-on-surface-variant">Gestión de reservas y recursos</span>
        </div>
      </header>

      <div class="flex flex-col gap-gutter-lg my-auto">
        <div class="flex flex-col gap-gutter-xs">
          <h1 class="font-headline text-headline-lg text-on-surface">Iniciar sesión</h1>
          <p class="font-body text-body-md text-on-surface-variant">
            Accede a tu organización para gestionar calendarios y espacios
          </p>
        </div>

        <LoginForm
          :is-loading="authStore.isLoading || isLoginTransition"
          @submit="handleLogin"
          @forgot-password="mode = 'forgot'"
        />
      </div>
    </section>

    <!-- Panel derecho: recuperación de contraseña -->
    <section
      aria-label="Formulario de recuperación de contraseña"
      :aria-hidden="!isForgot"
      class="relative z-10 p-section flex flex-col justify-between gap-gutter-xl transition-all duration-500 ease-out"
      :class="isForgot ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'"
    >
      <header class="flex items-center justify-between gap-gutter-md">
        <AppButton variant="pill" @click="mode = 'login'">
          <MaterialIcon name="arrow_back" size="15px" />
          <span>Volver a iniciar sesión</span>
        </AppButton>
        <span class="font-mono text-mono-sm text-on-surface-variant">Kora SAR</span>
      </header>

      <div class="flex flex-col gap-gutter-lg">
        <div class="w-12 h-12 rounded-xl bg-primary-tint text-on-primary-tint flex items-center justify-center">
          <MaterialIcon name="lock_reset" size="24px" />
        </div>

        <div class="flex flex-col gap-gutter-xs">
          <h2 class="font-headline text-headline-lg text-on-surface">Recuperar contraseña</h2>
          <p class="font-body text-body-md text-on-surface-variant">
            Ingresa el correo de tu cuenta y te enviaremos un enlace para restablecer tu acceso.
          </p>
        </div>

        <ForgotPasswordForm
          :is-loading="authStore.isLoading"
          v-model="resetEmail"
          @submit="handleResetPassword"
        />
      </div>

      <p class="font-body text-body-sm text-on-surface-variant">
        Si no recibes el correo en unos minutos, verifica tu carpeta de spam o contacta al administrador de tu organización.
      </p>
    </section>

    <AuthSwitchPanel
      :mode="mode"
      :is-hidden="arePanelsHidden"
      @back="mode = 'login'"
    />
  </div>
</template>
