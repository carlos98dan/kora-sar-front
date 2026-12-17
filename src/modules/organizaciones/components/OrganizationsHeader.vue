<script setup lang="ts">
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-gutter-lg">
    <div class="flex flex-col gap-gutter-xs">
      <h1 class="font-headline text-headline-lg text-on-surface text-balance">Gestión Multi-Tenant</h1>
      <p class="font-body text-body-md text-on-surface-variant">
        Crea organizaciones independientes y administra sus usuarios y administradores
      </p>
    </div>

    <AppBadge tone="primary">
      <span class="inline-flex items-center gap-gutter-xs">
        <MaterialIcon name="verified_user" size="14px" />
        <span>Acceso Super Admin</span>
      </span>
    </AppBadge>
  </div>
</template>
