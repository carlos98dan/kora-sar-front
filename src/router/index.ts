import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import AuthLayout from "@/layouts/AuthLayout.vue";
import MainLayout from "@/layouts/MainLayout.vue";
import { calendarioRoutes } from "@/modules/calendario/routes";
import { configuracionRoutes } from "@/modules/configuracion/routes";
import { inicioRoutes } from "@/modules/inicio/routes";
import { loginRoutes } from "@/modules/login/routes";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { organizacionesRoutes } from "@/modules/organizaciones/routes";
import { recursosRoutes } from "@/modules/recursos/routes";
import { reportesRoutes } from "@/modules/reportes/routes";
import { reservasRoutes } from "@/modules/reservas/routes";
import { tiposRecursoRoutes } from "@/modules/tipos-recurso/routes";
import { usuariosRolesRoutes } from "@/modules/usuarios-roles/routes";
import type { UserRole } from "@/shared/interfaces/role.interface";

const HOME_ROUTE_BY_ROLE: Record<UserRole, string> = {
  admin: "inicio",
  user: "inicio",
  super_admin: "organizaciones",
};

const restrictToRoles = (routes: RouteRecordRaw[], roles: UserRole[]): RouteRecordRaw[] =>
  routes.map((route) => ({ ...route, meta: { ...route.meta, roles } }));

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      component: AuthLayout,
      children: loginRoutes,
    },
    {
      path: "/",
      component: MainLayout,
      meta: { requiresAuth: true, roles: ["admin", "user"] satisfies UserRole[] },
      children: [
        ...inicioRoutes,
        ...calendarioRoutes,
        ...reservasRoutes,
        ...restrictToRoles(
          [
            ...recursosRoutes,
            ...tiposRecursoRoutes,
            ...usuariosRolesRoutes,
            ...reportesRoutes,
            ...configuracionRoutes,
          ],
          ["admin"],
        ),
      ],
    },
    {
      path: "/organizaciones",
      component: MainLayout,
      meta: { requiresAuth: true, roles: ["super_admin"] satisfies UserRole[] },
      children: organizacionesRoutes,
    },
  ],
});

router.beforeEach((to) => {
  const authStore = useAuthStore();
  const role = authStore.currentUser?.role;

  if (to.meta.requiresAuth && !authStore.token) {
    return { name: "login" };
  }

  if (to.name === "login" && role) {
    return { name: HOME_ROUTE_BY_ROLE[role] };
  }

  const allowedRoles = to.meta.roles as UserRole[] | undefined;

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    return { name: HOME_ROUTE_BY_ROLE[role] };
  }

  return true;
});

export default router;
