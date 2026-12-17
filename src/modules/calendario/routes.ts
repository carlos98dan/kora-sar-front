import type { RouteRecordRaw } from "vue-router";

export const calendarioRoutes: RouteRecordRaw[] = [
  {
    path: "/calendario",
    name: "calendario",
    component: () => import("@/modules/calendario/views/CalendarioView.vue"),
  },
];
