<script setup lang="ts">
import { computed } from "vue";
import loginWorkspaceImage from "@/assets/images/login-workspace.jpg";
import type { AuthMode, AuthStage } from "@/modules/login/interfaces/auth.interface";
import AppButton from "@/shared/components/button/AppButton.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  mode: AuthMode;
  stage: AuthStage;
  welcomeName: string;
}>();

const emit = defineEmits<{
  back: [];
}>();

const isForgot = computed(() => props.mode === "forgot");
const isIdle = computed(() => props.stage === "idle");
const isAuthenticated = computed(() => props.stage === "authenticated");

/* Cambio login/recuperación: transform 520ms. Expansión tras iniciar sesión: left/width 620ms. */
const overlayTransitionClasses = computed(() =>
  isIdle.value
    ? "transition-transform duration-[520ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
    : "transition-[left,width] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
);

const overlayClasses = computed(() => {
  if (!isIdle.value) {
    return "left-0 w-full translate-x-0";
  }
  return isForgot.value ? "left-1/2 w-1/2 -translate-x-full" : "left-1/2 w-1/2 translate-x-0";
});

const welcomeTitle = computed(() =>
  props.welcomeName ? `¡Bienvenido, ${props.welcomeName}!` : "¡Bienvenido!",
);
</script>

<template>
  <aside
    aria-label="Panel visual interactivo"
    class="absolute inset-y-0 z-20 rounded-2xl overflow-hidden shadow-2xl"
    :class="[overlayTransitionClasses, overlayClasses, isAuthenticated ? 'is-authenticated' : '']"
  >
    <img
      :src="loginWorkspaceImage"
      alt="Espacio de trabajo luminoso de Kora SAR"
      class="absolute inset-0 w-full h-full object-cover"
    />
    <div
      class="absolute inset-0 bg-gradient-to-t from-[#191C1D]/85 via-[#191C1D]/35 to-[#191C1D]/20 transition-all duration-500"
      :class="isIdle ? '' : 'backdrop-blur-md'"
    ></div>

    <div
      class="relative z-10 h-full p-section flex flex-col justify-between text-white transition-all duration-400"
      :class="isIdle ? 'opacity-100' : 'opacity-0 pointer-events-none'"
    >
      <div class="flex items-center justify-between gap-gutter-md">
        <span
          class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-[#191C1D]/65 backdrop-blur-md border border-white/25 font-label text-label-md text-white"
        >
          <MaterialIcon name="hub" size="14px" />
          <span>Plataforma Multi-Tenant</span>
        </span>
      </div>

      <div class="relative min-h-[168px]">
        <div
          class="flex flex-col gap-gutter-md transition-all duration-500 ease-out"
          :class="isForgot ? 'opacity-0 translate-y-3 pointer-events-none' : 'opacity-100 translate-y-0'"
        >
          <h2 class="font-headline text-headline-lg text-white">
            Cada espacio y recurso, siempre coordinado
          </h2>
          <p class="font-body text-body-md text-white/85">
            Organiza salas, equipos y reservas por organización desde un calendario claro y sin fricciones.
          </p>
        </div>

        <div
          class="absolute inset-0 flex flex-col gap-gutter-md transition-all duration-500 ease-out"
          :class="isForgot ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'"
        >
          <h2 class="font-headline text-headline-lg text-white">
            Recupera tu acceso de forma segura
          </h2>
          <p class="font-body text-body-md text-white/85">
            Te enviaremos un enlace temporal para que vuelvas a tu calendario sin perder tus reservas.
          </p>
          <div>
            <AppButton variant="glass" @click="emit('back')">
              <MaterialIcon name="login" size="15px" />
              <span>Ya recordé mi contraseña</span>
            </AppButton>
          </div>
        </div>
      </div>
    </div>

    <div
      aria-live="polite"
      class="absolute inset-0 z-20 flex flex-col items-center justify-center p-section text-center text-white transition-all duration-500 ease-out"
      :class="isAuthenticated ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'"
    >
      <div class="relative flex items-center justify-center mb-gutter-xl">
        <span class="kora-pulse-ring absolute w-24 h-24 rounded-full border-2 border-white/60"></span>
        <div class="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-2xl">
          <svg class="w-10 h-10" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path
              class="kora-check-path"
              d="M7 16.5L13 22.5L25 10.5"
              stroke="currentColor"
              stroke-width="3.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>

      <span
        class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-[#191C1D]/60 backdrop-blur-md border border-white/25 font-label text-label-md text-white mb-gutter-md"
      >
        <MaterialIcon name="verified_user" size="14px" />
        <span>Sesión verificada</span>
      </span>

      <h2 class="font-headline text-headline-lg text-white mb-gutter-xs">
        {{ welcomeTitle }}
      </h2>
      <p class="font-body text-body-md text-white/85 max-w-md mb-gutter-xl">
        Preparando tu espacio de trabajo y calendario de reservas en Campus Central...
      </p>

      <div class="w-full max-w-xs h-1.5 rounded-full bg-white/25 overflow-hidden">
        <div class="kora-progress-bar h-full w-full rounded-full bg-primary"></div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
@keyframes kora-check-draw {
  from {
    stroke-dashoffset: 36;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes kora-ring-pulse {
  0% {
    transform: scale(0.85);
    opacity: 0.7;
  }
  100% {
    transform: scale(1.65);
    opacity: 0;
  }
}

@keyframes kora-progress-fill {
  0% {
    transform: scaleX(0);
  }
  100% {
    transform: scaleX(1);
  }
}

.is-authenticated .kora-check-path {
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: kora-check-draw 500ms cubic-bezier(0.22, 1, 0.36, 1) 180ms forwards;
}

.is-authenticated .kora-pulse-ring {
  animation: kora-ring-pulse 1.1s cubic-bezier(0.22, 1, 0.36, 1) 150ms forwards;
}

.is-authenticated .kora-progress-bar {
  transform-origin: left center;
  transform: scaleX(0);
  animation: kora-progress-fill 1.45s cubic-bezier(0.22, 1, 0.36, 1) 250ms forwards;
}
</style>
