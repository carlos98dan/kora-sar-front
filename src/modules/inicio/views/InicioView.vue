<script setup lang="ts">
import { computed, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { MODULE_LAUNCHER_ITEMS } from "@/modules/inicio/constants/inicio";
import { useInicioStore } from "@/modules/inicio/stores/inicio.store";
import ModuleLauncherCard from "@/modules/inicio/components/ModuleLauncherCard.vue";
import WelcomeHeading from "@/modules/inicio/components/WelcomeHeading.vue";
import AppStatCard from "@/shared/components/stat-card/AppStatCard.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const authStore = useAuthStore();
const inicioStore = useInicioStore();

const fullName = computed(() =>
  authStore.currentUser
    ? `${authStore.currentUser.firstName} ${authStore.currentUser.lastName}`
    : "",
);

const greeting = computed(() =>
  authStore.isImpersonating
    ? `Bienvenida a ${authStore.impersonatedOrganization}`
    : `Bienvenida, ${fullName.value}`,
);

const launcherItems = computed(() =>
  MODULE_LAUNCHER_ITEMS.filter(
    (item) => authStore.currentUser && item.roles.includes(authStore.currentUser.role),
  ),
);

onMounted(() => {
  const organizationId = authStore.currentUser?.organizationId;

  if (organizationId) {
    inicioStore.loadDashboard(organizationId);
  }
});
</script>

<template>
  <div class="mx-auto max-w-6xl p-section flex flex-col gap-section">
    <WelcomeHeading :greeting="greeting" />

    <section aria-label="Resumen operativo del día" class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
      <p v-if="inicioStore.isLoading" class="font-body text-body-md text-on-surface-variant md:col-span-3">
        Cargando indicadores...
      </p>
      <template v-else>
        <AppStatCard v-for="stat in inicioStore.summaryStats" :key="stat.label" :item="stat" />
      </template>
    </section>

    <section aria-label="Módulos del sistema" class="flex flex-col gap-gutter-lg">
      <div class="flex items-center justify-between gap-gutter-md">
        <h2 class="font-headline text-headline-md text-on-surface">Módulos disponibles</h2>
        <span class="font-body text-body-sm text-on-surface-variant">Acceso habilitado según tu rol</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        <ModuleLauncherCard v-for="item in launcherItems" :key="item.to" :item="item" />
      </div>
    </section>

    <footer class="pt-gutter-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
      <RouterLink
        to="/configuracion"
        class="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
      >
        <MaterialIcon name="settings" size="15px" />
        <span>Configuración de organización</span>
      </RouterLink>
      <span class="font-mono text-mono-sm text-on-surface-variant">Kora SAR</span>
    </footer>
  </div>
</template>
