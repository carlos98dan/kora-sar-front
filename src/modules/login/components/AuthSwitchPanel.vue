<script setup lang="ts">
import { computed } from "vue";
import loginWorkspaceImage from "@/assets/images/login-workspace.jpg";
import type { AuthMode } from "@/modules/login/interfaces/auth.interface";
import AppButton from "@/shared/components/button/AppButton.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  mode: AuthMode;
  isHidden: boolean;
}>();

const emit = defineEmits<{
  back: [];
}>();

const isForgot = computed(() => props.mode === "forgot");

const overlayClasses = computed(() => {
  if (props.isHidden) {
    return "left-1/2 w-1/2 translate-x-0 opacity-0 pointer-events-none";
  }

  return isForgot.value ? "left-1/2 w-1/2 -translate-x-full" : "left-1/2 w-1/2 translate-x-0";
});
</script>

<template>
  <aside
    aria-label="Panel visual interactivo"
    class="absolute inset-y-0 z-20 rounded-2xl overflow-hidden shadow-2xl transition-[translate,opacity] duration-[520ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
    :class="overlayClasses"
  >
    <img
      :src="loginWorkspaceImage"
      alt="Espacio de trabajo luminoso de Kora SAR"
      class="absolute inset-0 w-full h-full object-cover"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-[#191C1D]/85 via-[#191C1D]/35 to-[#191C1D]/20"></div>

    <div class="relative z-10 h-full p-section flex flex-col justify-between text-white">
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
  </aside>
</template>
