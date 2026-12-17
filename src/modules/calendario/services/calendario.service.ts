import { mockApi } from "@/services/api";
import type { ApiResponse } from "@/shared/interfaces/api-response.interface";
import type { CalendarRecord } from "@/modules/calendario/interfaces/calendario.interface";

/* Temporal: lee el JSON de public/mock y filtra por organización. */
export const getCalendarRecord = async (organizationId: string): Promise<CalendarRecord> => {
  const { data: response } = await mockApi.get<ApiResponse<CalendarRecord[]>>("/calendar.json");
  const record = (response.data ?? []).find((item) => item.organizationId === organizationId);

  if (response.status === "error" || !record) {
    throw new Error("CALENDAR_NOT_FOUND");
  }

  return record;
};
