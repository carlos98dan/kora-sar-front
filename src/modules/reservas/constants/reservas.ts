import type { DataTableColumn } from "@/shared/interfaces/data-table.interface";

export const RESERVA_TABLE_COLUMNS: DataTableColumn[] = [
  { key: "code", label: "Código" },
  { key: "booking", label: "Reserva y recurso" },
  { key: "schedule", label: "Fecha y franja" },
  { key: "owner", label: "Responsable" },
  { key: "status", label: "Estado" },
  { key: "actions", label: "Acciones" },
];

export const RESERVA_STATUS_OPTIONS = [
  { value: "all", label: "Todas" },
  { value: "confirmed", label: "Confirmadas" },
  { value: "pending", label: "Pendientes" },
];
