<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { useReservaStore } from "@/modules/reservas/stores/reserva.store";
import AppBookingDetail from "@/shared/components/booking-detail/AppBookingDetail.vue";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const reservaStore = useReservaStore();

const detail = computed(() => reservaStore.detailFor(String(route.params.id)));

const goBack = (): void => {
  router.back();
};

onMounted(() => {
  const organizationId = authStore.currentUser?.organizationId;

  if (organizationId) {
    reservaStore.loadReservas(organizationId);
  }
});
</script>

<template>
  <div class="mx-auto max-w-6xl p-gutter-xl">
    <AppBookingDetail v-if="detail" :detail="detail" @back="goBack" />

    <p v-else-if="reservaStore.isLoading" class="font-body text-body-md text-on-surface-variant">
      Cargando reserva...
    </p>

    <p v-else class="font-body text-body-md text-on-surface-variant">
      No encontramos esta reserva en tu organización.
    </p>
  </div>
</template>
