<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import type { Organization } from "@/modules/organizaciones/interfaces/organizacion.interface";
import {
  ORGANIZATION_METRIC_DEFINITIONS,
  ORGANIZATION_TABLE_COLUMNS,
} from "@/modules/organizaciones/constants/organizaciones";
import { useOrganizacionStore } from "@/modules/organizaciones/stores/organizacion.store";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import OrganizationTableRow from "@/modules/organizaciones/components/OrganizationTableRow.vue";
import OrganizationsHeader from "@/modules/organizaciones/components/OrganizationsHeader.vue";
import AppDataTable from "@/shared/components/data-table/AppDataTable.vue";
import AppSearchInput from "@/shared/components/search-input/AppSearchInput.vue";
import AppStatCard from "@/shared/components/stat-card/AppStatCard.vue";
import type { StatCardItem } from "@/shared/interfaces/stat-card.interface";

const router = useRouter();
const authStore = useAuthStore();
const organizacionStore = useOrganizacionStore();

const metrics = computed<StatCardItem[]>(() =>
  ORGANIZATION_METRIC_DEFINITIONS.map(({ key, ...definition }) => ({
    ...definition,
    value: organizacionStore.metricValues[key],
  })),
);

/* Entra al contexto de la organización seleccionada, en solo lectura. */
const handleSelectOrganization = (organization: Organization): void => {
  authStore.startImpersonation(organization.id, organization.name);

  router.push({ name: "inicio" });
};

onMounted(() => {
  organizacionStore.loadOrganizations();
});
</script>

<template>
  <div class="p-gutter-xl flex flex-col gap-gutter-xl">
    <OrganizationsHeader />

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

      <AppDataTable
        v-else
        table-label="Lista de organizaciones"
        :columns="ORGANIZATION_TABLE_COLUMNS"
        :rows="organizacionStore.filteredOrganizations"
        :row-key="(organization: Organization) => organization.id"
        empty-message="No se encontraron organizaciones."
      >
        <template #row="{ row }">
          <OrganizationTableRow :organization="row" @select="handleSelectOrganization(row)" />
        </template>
      </AppDataTable>
    </div>
  </div>
</template>
