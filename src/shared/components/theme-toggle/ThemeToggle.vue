<script setup lang="ts">
import { useTheme } from "@/shared/composables/useTheme";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const { isDark, toggleTheme } = useTheme();
</script>

<template>
  <button
    type="button"
    :aria-pressed="isDark"
    aria-label="Cambiar tema claro u oscuro"
    class="fixed top-6 right-6 z-40 inline-flex items-center gap-gutter-sm cursor-pointer px-gutter-md py-gutter-sm rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low font-label text-label-md shadow-sm transition-colors duration-state-change"
    @click="toggleTheme"
  >
    <MaterialIcon :name="isDark ? 'light_mode' : 'dark_mode'" size="18px" />
    <span>{{ isDark ? "Tema claro" : "Tema oscuro" }}</span>
  </button>
</template>
