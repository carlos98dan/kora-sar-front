import { createRouter, createWebHistory } from "vue-router";
import AuthLayout from "@/layouts/AuthLayout.vue";
import MainLayout from "@/layouts/MainLayout.vue";
import { calendarioRoutes } from "@/modules/calendario/routes";
import { configuracionRoutes } from "@/modules/configuracion/routes";
import { inicioRoutes } from "@/modules/inicio/routes";
import { loginRoutes } from "@/modules/login/routes";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { recursosRoutes } from "@/modules/recursos/routes";
import { reportesRoutes } from "@/modules/reportes/routes";
import { reservasRoutes } from "@/modules/reservas/routes";
import { tiposRecursoRoutes } from "@/modules/tipos-recurso/routes";
import { usuariosRolesRoutes } from "@/modules/usuarios-roles/routes";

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
      meta: { requiresAuth: true },
      children: [
        ...inicioRoutes,
        ...calendarioRoutes,
        ...recursosRoutes,
        ...tiposRecursoRoutes,
        ...reservasRoutes,
        ...usuariosRolesRoutes,
        ...reportesRoutes,
        ...configuracionRoutes,
      ],
    },
  ],
});

router.beforeEach((to) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.token) {
    return { name: "login" };
  }

  if (to.name === "login" && authStore.token) {
    return { name: "inicio" };
  }

  return true;
});

export default router;
