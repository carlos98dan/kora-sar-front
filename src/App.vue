<script setup lang="ts">
import { RouterView } from "vue-router";
import AppToastContainer from "@/shared/components/toast/AppToastContainer.vue";
import LoginTransitionOverlay from "@/modules/login/components/LoginTransitionOverlay.vue";
</script>

<template>
  <RouterView />
  <AppToastContainer position="top-center" />
  <LoginTransitionOverlay />
</template>
