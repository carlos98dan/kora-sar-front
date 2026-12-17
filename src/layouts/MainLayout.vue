<script setup lang="ts">
import { computed } from "vue";
import { RouterView, useRouter } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { useLoginTransitionStore } from "@/modules/login/stores/login-transition.store";
import AppSidebar from "@/shared/components/sidebar/AppSidebar.vue";
import { NAVIGATION_BY_ROLE } from "@/shared/constants/navigation";

const router = useRouter();
const authStore = useAuthStore();

const menu = computed(() => NAVIGATION_BY_ROLE[authStore.currentUser?.role ?? "admin"]);

const transitionStore = useLoginTransitionStore();

const handleLogout = (): void => {
  transitionStore.startLogout(() => {
    authStore.logout();
    return router.push({ name: "login" });
  });
};
</script>

<template>
  <div class="min-h-screen flex bg-surface">
    <AppSidebar
      :subtitle="menu.subtitle"
      :home-to="menu.homeTo"
      :items="menu.items"
      @logout="handleLogout"
    />

    <main class="flex-1 min-w-0">
      <RouterView />
    </main>
  </div>
</template>
