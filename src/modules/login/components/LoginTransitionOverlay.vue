<script setup lang="ts">
import { computed } from "vue";
import loginWorkspaceImage from "@/assets/images/login-workspace.jpg";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import { useLoginTransitionStore } from "@/modules/login/stores/login-transition.store";

const transitionStore = useLoginTransitionStore();

const frameStyle = computed(() => {
  const frame = transitionStore.frame;

  if (!frame) {
    return {};
  }

  return {
    top: `${frame.top}px`,
    left: `${frame.left}px`,
    width: `${frame.width}px`,
    height: `${frame.height}px`,
    borderRadius: `${frame.radius}px`,
  };
});

const welcomeTitle = computed(() =>
  transitionStore.welcomeName ? `¡Bienvenido, ${transitionStore.welcomeName}!` : "¡Bienvenido!",
);

const isLoginMode = computed(() => transitionStore.mode === "login");
</script>

<template>
  <Transition name="login-transition">
    <div
      v-if="transitionStore.frame"
      class="login-overlay fixed z-50 overflow-hidden shadow-2xl"
      :class="{ 'is-authenticated': transitionStore.isAuthenticated && isLoginMode }"
      :style="frameStyle"
    >
      <img
        :src="loginWorkspaceImage"
        alt="Espacio de trabajo luminoso de Kora SAR"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#191C1D]/85 via-[#191C1D]/35 to-[#191C1D]/20"
        :class="{ 'backdrop-blur-md': isLoginMode }"
      ></div>

      <div class="relative z-10 h-full p-section flex flex-col items-center justify-center text-center text-white">
        <template v-if="isLoginMode">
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

          <span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-[#191C1D]/60 backdrop-blur-md border border-white/25 font-label text-label-md text-white mb-gutter-md">
            <MaterialIcon name="verified_user" size="14px" />
            <span>Sesión verificada</span>
          </span>

          <h2 class="font-headline text-headline-lg text-white mb-gutter-xs">{{ welcomeTitle }}</h2>
          <p class="font-body text-body-md text-white/85 max-w-md mb-gutter-xl">
            Preparando tu espacio de trabajo y calendario de reservas en Campus Central...
          </p>

          <div class="w-full max-w-xs h-1.5 rounded-full bg-white/25 overflow-hidden">
            <div class="kora-progress-bar h-full w-full rounded-full bg-primary"></div>
          </div>
        </template>

        <template v-else>
          <div class="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-2xl mb-gutter-xl">
            <MaterialIcon name="logout" size="32px" />
          </div>

          <h2 class="font-headline text-headline-lg text-white mb-gutter-xs">Sesión cerrada</h2>
          <p class="font-body text-body-md text-white/85 max-w-md">
            Tu sesión se cerró correctamente. Esperamos verte pronto.
          </p>
        </template>
      </div>
    </div>
  </Transition>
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

.login-overlay {
  transition:
    top 700ms cubic-bezier(0.22, 1, 0.36, 1),
    left 700ms cubic-bezier(0.22, 1, 0.36, 1),
    width 700ms cubic-bezier(0.22, 1, 0.36, 1),
    height 700ms cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.login-transition-enter-active {
  transition:
    opacity 300ms ease-out,
    top 700ms cubic-bezier(0.22, 1, 0.36, 1),
    left 700ms cubic-bezier(0.22, 1, 0.36, 1),
    width 700ms cubic-bezier(0.22, 1, 0.36, 1),
    height 700ms cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.login-transition-leave-active {
  transition: opacity 500ms ease-in;
}

.login-transition-enter-from,
.login-transition-leave-to {
  opacity: 0;
}
</style>
