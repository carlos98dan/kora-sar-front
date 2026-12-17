import type { RouteRecordRaw } from "vue-router";

export const tiposRecursoRoutes: RouteRecordRaw[] = [
  {
    path: "/tipos-recurso",
    name: "tipos-recurso",
    component: () => import("@/modules/tipos-recurso/views/TiposRecursoView.vue"),
  },
];
