import { mockApi } from "@/services/api";
import type { ApiResponse } from "@/shared/interfaces/api-response.interface";
import type { Organization } from "@/modules/organizaciones/interfaces/organizacion.interface";

/* Temporal: lee el JSON de public/mock hasta que exista el backend. */
export const getOrganizations = async (): Promise<Organization[]> => {
  const { data: response } = await mockApi.get<ApiResponse<Organization[]>>("/organizations.json");

  if (response.status === "error" || !response.data) {
    throw new Error("ORGANIZATIONS_NOT_FOUND");
  }

  return response.data;
};
