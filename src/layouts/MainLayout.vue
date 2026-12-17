<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/modules/login/stores/auth.store";
import { useLoginTransitionStore } from "@/modules/login/stores/login-transition.store";
import AppButton from "@/shared/components/button/AppButton.vue";
import AppImpersonationBanner from "@/shared/components/impersonation-banner/AppImpersonationBanner.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import AppSidebar from "@/shared/components/sidebar/AppSidebar.vue";
import { NAVIGATION_BY_ROLE } from "@/shared/constants/navigation";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const transitionStore = useLoginTransitionStore();

const isSidebarOpen = ref(false);

const menu = computed(() => NAVIGATION_BY_ROLE[authStore.currentUser?.role ?? "admin"]);

const openSidebar = (): void => {
  isSidebarOpen.value = true;
};

const closeSidebar = (): void => {
  isSidebarOpen.value = false;
};

const handleEscape = (event: KeyboardEvent): void => {
  if (event.key === "Escape") {
    closeSidebar();
  }
};

watch(
  () => route.fullPath,
  () => closeSidebar(),
);

onMounted(() => {
  window.addEventListener("keydown", handleEscape);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleEscape);
});

const handleLogout = (): void => {
  closeSidebar();
  transitionStore.startLogout(() => {
    authStore.logout();
    return router.push({ name: "login" });
  });
};

const handleExitImpersonation = (): void => {
  authStore.stopImpersonation();
  router.push({ name: "organizaciones" });
};
</script>

<template>
  <div class="min-h-screen flex bg-surface">
    <AppSidebar
      :subtitle="menu.subtitle"
      :home-to="menu.homeTo"
      :items="menu.items"
      :is-open="isSidebarOpen"
      @logout="handleLogout"
      @close="closeSidebar"
    />

    <div
      v-if="isSidebarOpen"
      class="fixed inset-0 z-40 bg-on-surface/30 md:hidden"
      aria-hidden="true"
      @click="closeSidebar"
    ></div>

    <div class="flex-1 min-w-0 flex flex-col">
      <header
        class="md:hidden sticky top-0 z-30 flex items-center gap-gutter-md px-gutter-lg py-gutter-md bg-surface-container-lowest border-b border-outline-variant"
      >
        <AppButton variant="icon" aria-label="Abrir menú" @click="openSidebar">
          <MaterialIcon name="menu" size="20px" />
        </AppButton>
        <span class="font-title text-title-md text-on-surface">Kora SAR</span>
      </header>

      <AppImpersonationBanner
        v-if="authStore.isImpersonating"
        :organization-name="authStore.impersonatedOrganization ?? ''"
        @exit="handleExitImpersonation"
      />

      <main class="flex-1 min-w-0">
        <RouterView />
      </main>
    </div>
  </div>
</template>
