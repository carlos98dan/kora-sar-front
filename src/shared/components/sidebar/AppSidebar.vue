<script setup lang="ts">
import { RouterLink } from "vue-router";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import { useTheme } from "@/shared/composables/useTheme";
import { SIDEBAR_NAVIGATION } from "@/shared/constants/navigation";

const emit = defineEmits<{
  logout: [];
}>();

const { isDark, toggleTheme } = useTheme();

const itemBaseClasses =
  "w-full flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-md font-label text-label-lg transition-colors duration-state-change";
</script>

<template>
  <aside
    class="w-60 shrink-0 sticky top-0 h-screen bg-surface-container-lowest border-r border-outline-variant flex flex-col justify-between p-gutter-xl"
  >
    <div class="flex flex-col gap-section">
      <div class="flex items-center gap-gutter-md px-gutter-sm">
        <div class="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center shrink-0">
          <MaterialIcon name="calendar_view_week" size="18px" />
        </div>
        <div class="flex flex-col">
          <span class="font-title text-title-md text-on-surface">Kora SAR</span>
          <span class="font-body text-body-sm text-on-surface-variant">Gestión de reservas</span>
        </div>
      </div>

      <nav aria-label="Navegación principal" class="flex flex-col gap-gutter-xs">
        <template v-for="item in SIDEBAR_NAVIGATION" :key="item.label">
          <RouterLink v-if="item.to" v-slot="{ href, navigate, isActive }" :to="item.to" custom>
            <a
              :href="href"
              :class="[
                itemBaseClasses,
                isActive
                  ? 'bg-primary-tint text-on-primary-tint'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface',
              ]"
              :aria-current="isActive ? 'page' : undefined"
              @click="navigate"
            >
              <MaterialIcon :name="item.icon" size="18px" :filled="isActive" />
              <span>{{ item.label }}</span>
            </a>
          </RouterLink>

          <span
            v-else
            aria-disabled="true"
            :class="[itemBaseClasses, 'text-on-surface-variant opacity-50 cursor-default']"
          >
            <MaterialIcon :name="item.icon" size="18px" />
            <span>{{ item.label }}</span>
          </span>
        </template>
      </nav>
    </div>

    <div class="flex flex-col gap-gutter-md">
      <button
        type="button"
        :aria-pressed="isDark"
        :class="[itemBaseClasses, 'justify-between text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface cursor-pointer']"
        @click="toggleTheme"
      >
        <span class="flex items-center gap-gutter-md">
          <MaterialIcon :name="isDark ? 'light_mode' : 'dark_mode'" size="18px" />
          <span>{{ isDark ? "Tema claro" : "Tema oscuro" }}</span>
        </span>
        <span class="w-9 h-5 rounded-full bg-surface-container-high p-0.5 flex items-center transition-colors duration-state-change">
          <span
            class="w-4 h-4 rounded-full transition-transform duration-state-change"
            :class="isDark ? 'translate-x-4 bg-primary' : 'bg-on-surface-variant'"
          ></span>
        </span>
      </button>

      <button
        type="button"
        :class="[itemBaseClasses, 'text-on-surface-variant hover:bg-error-container hover:text-on-error-container cursor-pointer']"
        @click="emit('logout')"
      >
        <MaterialIcon name="logout" size="18px" />
        <span>Cerrar sesión</span>
      </button>
    </div>
  </aside>
</template>
