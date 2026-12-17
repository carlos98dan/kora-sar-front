import { mockApi } from "@/services/api";
import type { ApiResponse } from "@/shared/interfaces/api-response.interface";
import type {
  DashboardRecord,
  DashboardValues,
} from "@/modules/inicio/interfaces/inicio.interface";

/* Temporal: lee el JSON único de public/mock y filtra por organización. */
export const getDashboardValues = async (organizationId: string): Promise<DashboardValues> => {
  const { data: response } = await mockApi.get<ApiResponse<DashboardRecord[]>>("/dashboard.json");
  const record = (response.data ?? []).find((item) => item.organizationId === organizationId);

  if (response.status === "error" || !record) {
    throw new Error("DASHBOARD_NOT_FOUND");
  }

  return record.values;
};
