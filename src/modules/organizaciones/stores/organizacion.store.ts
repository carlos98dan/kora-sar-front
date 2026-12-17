import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type { Organization } from "@/modules/organizaciones/interfaces/organizacion.interface";
import { getOrganizations } from "@/modules/organizaciones/services/organizacion.service";
import { useToastStore } from "@/stores/toast.store";

export const useOrganizacionStore = defineStore("organizaciones", () => {
  const organizations = ref<Organization[]>([]);
  const searchQuery = ref("");
  const isLoading = ref(false);

  const filteredOrganizations = computed<Organization[]>(() => {
    const query = searchQuery.value.trim().toLowerCase();

    if (!query) {
      return organizations.value;
    }

    return organizations.value.filter((organization) =>
      [organization.name, organization.domain, organization.adminName, organization.adminEmail].some(
        (field) => field.toLowerCase().includes(query),
      ),
    );
  });

  const metricValues = computed(() => ({
    organizations: String(organizations.value.length),
    users: String(organizations.value.reduce((total, item) => total + item.usersCount, 0)),
    reservations: String(
      organizations.value.reduce((total, item) => total + item.reservationsThisMonth, 0),
    ),
  }));

  const loadOrganizations = async (): Promise<void> => {
    isLoading.value = true;

    try {
      organizations.value = await getOrganizations();
    } catch {
      useToastStore().show({
        variant: "error",
        title: "Error al cargar organizaciones",
        message: "No fue posible cargar las organizaciones. Inténtalo de nuevo.",
      });
    } finally {
      isLoading.value = false;
    }
  };

  return {
    organizations,
    searchQuery,
    isLoading,
    filteredOrganizations,
    metricValues,
    loadOrganizations,
  };
});
