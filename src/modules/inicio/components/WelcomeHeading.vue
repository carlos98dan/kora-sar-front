<script setup lang="ts">
import { RouterLink } from "vue-router";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

defineProps<{ fullName: string }>();
</script>

<template>
  <section aria-label="Bienvenida al espacio de trabajo" class="flex flex-wrap items-end justify-between gap-gutter-xl">
    <div class="flex flex-col gap-gutter-xs max-w-2xl">
      <span class="inline-flex items-center gap-gutter-xs font-label text-label-md text-primary">
        <MaterialIcon name="verified_user" size="14px" />
        <span>Sesión activa</span>
      </span>
      <h1 class="font-headline text-headline-lg text-on-surface text-balance">
        Bienvenida, {{ fullName }}
      </h1>
      <p class="font-body text-body-md text-on-surface-variant text-pretty">
        Selecciona el módulo al que deseas ingresar o revisa el estado operativo antes de iniciar tu jornada.
      </p>
    </div>

    <RouterLink
      to="/calendario"
      class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-md bg-primary text-on-primary hover:bg-primary-hover hover:text-on-primary-hover font-label text-label-lg transition-colors duration-state-change shrink-0"
    >
      <MaterialIcon name="calendar_month" size="18px" />
      <span>Ir al calendario</span>
    </RouterLink>
  </section>
</template>
