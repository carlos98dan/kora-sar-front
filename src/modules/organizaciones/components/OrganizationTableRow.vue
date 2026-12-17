<script setup lang="ts">
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import {
  ORGANIZATION_ICON,
  ORGANIZATION_STATUS_BADGE,
} from "@/modules/organizaciones/constants/organizaciones";
import type { Organization } from "@/modules/organizaciones/interfaces/organizacion.interface";

const props = defineProps<{
  organization: Organization;
}>();

const emit = defineEmits<{
  select: [];
}>();
</script>

<template>
  <tr
    tabindex="0"
    class="cursor-pointer hover:bg-surface-container-low/50 transition-colors focus:outline-none focus-visible:bg-primary-tint/40"
    @click="emit('select')"
    @keydown.enter="emit('select')"
  >
    <td class="py-gutter-md px-gutter-lg">
      <div class="flex items-center gap-gutter-md">
        <span class="w-9 h-9 rounded-md bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0">
          <MaterialIcon :name="ORGANIZATION_ICON" size="15px" />
        </span>
        <div class="flex flex-col">
          <span class="font-title text-title-md text-on-surface">{{ props.organization.name }}</span>
          <span class="font-mono text-mono-sm text-on-surface-variant">{{ props.organization.domain }}</span>
        </div>
      </div>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <div class="flex flex-col">
        <span class="font-body text-body-md text-on-surface">{{ props.organization.adminName }}</span>
        <span class="font-body text-body-sm text-on-surface-variant">{{ props.organization.adminEmail }}</span>
      </div>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <span class="font-mono text-mono-md text-on-surface tabular-nums">
        {{ props.organization.usersCount }} usuarios
      </span>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <AppBadge :tone="ORGANIZATION_STATUS_BADGE[props.organization.status].tone">
        {{ ORGANIZATION_STATUS_BADGE[props.organization.status].label }}
      </AppBadge>
    </td>
  </tr>
</template>
