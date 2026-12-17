import type { RouteRecordRaw } from "vue-router";

export const reservasRoutes: RouteRecordRaw[] = [
  {
    path: "/reservas",
    name: "reservas",
    component: () => import("@/modules/reservas/views/ReservasView.vue"),
  },
  {
    path: "/reservas/:id",
    name: "reserva-detalle",
    component: () => import("@/modules/reservas/views/ReservaDetalleView.vue"),
  },
];
