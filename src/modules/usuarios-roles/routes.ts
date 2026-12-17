import type { RouteRecordRaw } from "vue-router";

export const usuariosRolesRoutes: RouteRecordRaw[] = [
  {
    path: "/usuarios-roles",
    name: "usuarios-roles",
    component: () => import("@/modules/usuarios-roles/views/UsuariosRolesView.vue"),
  },
];
