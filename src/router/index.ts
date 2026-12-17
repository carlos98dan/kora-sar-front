import { createRouter, createWebHistory } from "vue-router";
import AuthLayout from "@/layouts/AuthLayout.vue";
import MainLayout from "@/layouts/MainLayout.vue";
import { calendarioRoutes } from "@/modules/calendario/routes";
import { loginRoutes } from "@/modules/login/routes";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/login" },
    { path: "", component: AuthLayout, children: loginRoutes },
    { path: "", component: MainLayout, children: calendarioRoutes },
  ],
});

export default router;
