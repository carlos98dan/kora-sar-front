<script setup lang="ts">
import { RouterView } from "vue-router";
import ThemeToggle from "@/shared/components/theme-toggle/ThemeToggle.vue";
</script>

<template>
  <ThemeToggle />

  <main class="min-h-screen flex items-center justify-center p-gutter-xl bg-surface">
    <RouterView />
  </main>
</template>
