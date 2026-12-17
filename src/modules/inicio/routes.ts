import type { RouteRecordRaw } from "vue-router";

export const inicioRoutes: RouteRecordRaw[] = [
  {
    path: "",
    name: "inicio",
    component: () => import("@/modules/inicio/views/InicioView.vue"),
  },
];
