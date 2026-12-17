export type OrganizationStatus = "active" | "trial";

export interface Organization {
  id: string;
  name: string;
  domain: string;
  adminName: string;
  adminEmail: string;
  usersCount: number;
  reservationsThisMonth: number;
  status: OrganizationStatus;
}
