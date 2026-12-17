<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { RESERVA_STATUS_OPTIONS, RESERVA_TABLE_COLUMNS } from "@/modules/reservas/constants/reservas";
import { useReservaStore } from "@/modules/reservas/stores/reserva.store";
import ReservaTableRow from "@/modules/reservas/components/ReservaTableRow.vue";
import AppDataTable from "@/shared/components/data-table/AppDataTable.vue";
import AppSearchInput from "@/shared/components/search-input/AppSearchInput.vue";
import AppSegmentedControl from "@/shared/components/segmented-control/AppSegmentedControl.vue";
import type { Booking } from "@/shared/interfaces/booking.interface";

const authStore = useAuthStore();
const reservaStore = useReservaStore();

const statusFilter = computed({
  get: () => reservaStore.statusFilter,
  set: (value: string) => {
    reservaStore.statusFilter = value as typeof reservaStore.statusFilter;
  },
});

onMounted(() => {
  const organizationId = authStore.currentUser?.organizationId;

  if (organizationId) {
    reservaStore.loadReservas(organizationId);
  }
});
</script>

<template>
  <div class="mx-auto max-w-6xl p-gutter-xl flex flex-col gap-gutter-xl">
    <div class="flex flex-col gap-gutter-xs">
      <h1 class="font-headline text-headline-lg text-on-surface text-balance">Listado de reservas</h1>
      <p class="font-body text-body-md text-on-surface-variant">Consulta y revisa las reservas de tu organización</p>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-gutter-md">
      <AppSearchInput
        v-model="reservaStore.searchQuery"
        label="Buscar reserva"
        placeholder="Buscar por código, título, recurso o responsable..."
      />

      <AppSegmentedControl v-model="statusFilter" label="Filtrar por estado" :options="RESERVA_STATUS_OPTIONS" />
    </div>

    <p v-if="reservaStore.isLoading" class="font-body text-body-md text-on-surface-variant">
      Cargando reservas...
    </p>

    <AppDataTable
      v-else
      table-label="Lista de reservas"
      :columns="RESERVA_TABLE_COLUMNS"
      :rows="reservaStore.filteredBookings"
      :row-key="(booking: Booking) => booking.id"
      empty-message="No se encontraron reservas."
    >
      <template #row="{ row }">
        <ReservaTableRow :booking="row" :resource="reservaStore.resourceFor(row.resourceId)" />
      </template>
    </AppDataTable>
  </div>
</template>
