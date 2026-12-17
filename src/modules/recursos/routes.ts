import type { RouteRecordRaw } from "vue-router";

export const recursosRoutes: RouteRecordRaw[] = [
  {
    path: "/recursos",
    name: "recursos",
    component: () => import("@/modules/recursos/views/RecursosView.vue"),
  },
];
