import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { SUMMARY_STAT_DEFINITIONS } from "@/modules/inicio/constants/inicio";
import type { DashboardValues } from "@/modules/inicio/interfaces/inicio.interface";
import { getDashboardValues } from "@/modules/inicio/services/inicio.service";
import type { StatCardItem } from "@/shared/interfaces/stat-card.interface";
import { useToastStore } from "@/stores/toast.store";

export const useInicioStore = defineStore("inicio", () => {
  const values = ref<DashboardValues | null>(null);
  const isLoading = ref(false);

  const summaryStats = computed<StatCardItem[]>(() => {
    if (!values.value) {
      return [];
    }

    const currentValues = values.value;

    return SUMMARY_STAT_DEFINITIONS.map(({ key, ...definition }) => ({
      ...definition,
      value: currentValues[key],
    }));
  });

  const loadDashboard = async (organizationId: string): Promise<void> => {
    isLoading.value = true;

    try {
      values.value = await getDashboardValues(organizationId);
    } catch {
      useToastStore().show({
        variant: "error",
        title: "Error al cargar el inicio",
        message: "No fue posible cargar los datos de tu organización. Inténtalo de nuevo.",
      });
    } finally {
      isLoading.value = false;
    }
  };

  return { summaryStats, isLoading, loadDashboard };
});
