import { mockApi } from "@/services/api";
import type {
  DashboardRecord,
  DashboardValues,
} from "@/modules/inicio/interfaces/inicio.interface";

/* Temporal: lee el JSON único de public/mock y filtra por organización. */
export const getDashboardValues = async (organizationId: string): Promise<DashboardValues> => {
  const { data: records } = await mockApi.get<DashboardRecord[]>("/dashboard.json");
  const record = records.find((item) => item.organizationId === organizationId);

  if (!record) {
    throw new Error("DASHBOARD_NOT_FOUND");
  }

  return record.values;
};
