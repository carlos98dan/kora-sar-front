export type StatTone = "primary" | "success" | "warning";

export interface StatCardItem {
  label: string;
  value: string;
  detail: string;
  icon: string;
  tone: StatTone;
}
