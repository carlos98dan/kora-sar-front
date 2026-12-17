import type { RouteRecordRaw } from "vue-router";

export const organizacionesRoutes: RouteRecordRaw[] = [
  {
    path: "",
    name: "organizaciones",
    component: () => import("@/modules/organizaciones/views/OrganizacionesView.vue"),
  },
];
