import type { RouteRecordRaw } from "vue-router";

export const reportesRoutes: RouteRecordRaw[] = [
  {
    path: "/reportes",
    name: "reportes",
    component: () => import("@/modules/reportes/views/ReportesView.vue"),
  },
];
