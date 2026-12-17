<script setup lang="ts">
import { RouterView, useRouter } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import AppSidebar from "@/shared/components/sidebar/AppSidebar.vue";

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = (): void => {
  authStore.logout();
  router.push({ name: "login" });
};
</script>

<template>
  <div class="min-h-screen flex bg-surface">
    <AppSidebar @logout="handleLogout" />

    <main class="flex-1 min-w-0">
      <RouterView />
    </main>
  </div>
</template>
