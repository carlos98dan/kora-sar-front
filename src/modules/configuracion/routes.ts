import type { RouteRecordRaw } from "vue-router";

export const configuracionRoutes: RouteRecordRaw[] = [
  {
    path: "/configuracion",
    name: "configuracion",
    component: () => import("@/modules/configuracion/views/ConfiguracionView.vue"),
  },
];
