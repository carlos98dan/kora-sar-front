<script setup lang="ts">
import AppButton from "@/shared/components/button/AppButton.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  organizationName: string;
}>();

const emit = defineEmits<{
  exit: [];
}>();
</script>

<template>
  <div
    role="status"
    class="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-xl py-gutter-sm bg-warning-container text-on-warning-container"
  >
    <span class="inline-flex items-center gap-gutter-sm font-label text-label-md">
      <MaterialIcon name="visibility" size="16px" />
      <span>Estás viendo {{ props.organizationName }} como super administrador · Solo lectura</span>
    </span>

    <AppButton variant="pill" @click="emit('exit')">
      <MaterialIcon name="arrow_back" size="15px" />
      <span>Volver a super administrador</span>
    </AppButton>
  </div>
</template>
