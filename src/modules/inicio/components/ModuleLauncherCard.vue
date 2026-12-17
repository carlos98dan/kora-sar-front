<script setup lang="ts">
import { RouterLink } from "vue-router";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import type { LauncherTone, ModuleLauncherItem } from "@/modules/inicio/interfaces/inicio.interface";

const props = defineProps<{ item: ModuleLauncherItem }>();

const toneClasses: Record<LauncherTone, string> = {
  primary: "bg-primary-tint text-on-primary-tint",
  secondary: "bg-secondary-container text-on-secondary-container",
};
</script>

<template>
  <RouterLink
    :to="props.item.to"
    class="group p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary hover:bg-surface-container-low flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change h-full"
  >
    <div class="flex flex-col gap-gutter-md">
      <div
        class="w-11 h-11 rounded-lg flex items-center justify-center"
        :class="toneClasses[props.item.tone]"
      >
        <MaterialIcon :name="props.item.icon" size="18px" />
      </div>

      <div class="flex flex-col gap-gutter-xs">
        <h3 class="font-title text-title-md text-on-surface">{{ props.item.title }}</h3>
        <p class="font-body text-body-sm text-on-surface-variant text-pretty">{{ props.item.description }}</p>
      </div>
    </div>

    <div class="flex items-center justify-between pt-gutter-sm border-t border-outline-variant">
      <span class="font-label text-label-md text-primary">Ingresar al módulo</span>
      <MaterialIcon
        name="arrow_forward"
        size="15px"
        class="text-primary transition-transform duration-state-change group-hover:translate-x-1"
      />
    </div>
  </RouterLink>
</template>
