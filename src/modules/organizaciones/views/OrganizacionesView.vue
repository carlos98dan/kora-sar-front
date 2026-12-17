<script setup lang="ts">
import { computed, onMounted } from "vue";
import {
  ORGANIZATION_METRIC_DEFINITIONS,
} from "@/modules/organizaciones/constants/organizaciones";
import { useOrganizacionStore } from "@/modules/organizaciones/stores/organizacion.store";
import OrganizationTable from "@/modules/organizaciones/components/OrganizationTable.vue";
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import AppSearchInput from "@/shared/components/search-input/AppSearchInput.vue";
import AppStatCard from "@/shared/components/stat-card/AppStatCard.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import type { StatCardItem } from "@/shared/interfaces/stat-card.interface";

const organizacionStore = useOrganizacionStore();

const metrics = computed<StatCardItem[]>(() =>
  ORGANIZATION_METRIC_DEFINITIONS.map(({ key, ...definition }) => ({
    ...definition,
    value: organizacionStore.metricValues[key],
  })),
);

onMounted(() => {
  organizacionStore.loadOrganizations();
});
</script>

<template>
  <div class="p-gutter-xl flex flex-col gap-gutter-xl">
    <div class="flex flex-wrap items-center justify-between gap-gutter-lg">
      <div class="flex flex-col gap-gutter-xs">
        <h1 class="font-headline text-headline-lg text-on-surface text-balance">Gestión Multi-Tenant</h1>
        <p class="font-body text-body-md text-on-surface-variant">
          Crea organizaciones independientes y administra sus usuarios y administradores
        </p>
      </div>

      <AppBadge tone="primary">
        <span class="inline-flex items-center gap-gutter-xs">
          <MaterialIcon name="verified_user" size="14px" />
          <span>Acceso Super Admin</span>
        </span>
      </AppBadge>
    </div>

    <section aria-label="Resumen multi-tenant" class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
      <AppStatCard v-for="metric in metrics" :key="metric.label" :item="metric" />
    </section>

    <div class="flex flex-col gap-gutter-md">
      <AppSearchInput
        v-model="organizacionStore.searchQuery"
        label="Buscar organización"
        placeholder="Buscar organización o dominio..."
      />

      <p v-if="organizacionStore.isLoading" class="font-body text-body-md text-on-surface-variant">
        Cargando organizaciones...
      </p>
      <OrganizationTable v-else :organizations="organizacionStore.filteredOrganizations" />
    </div>
  </div>
</template>
