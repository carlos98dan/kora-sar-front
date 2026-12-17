<script setup lang="ts">
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import {
  ORGANIZATION_ICON,
  ORGANIZATION_STATUS_BADGE,
} from "@/modules/organizaciones/constants/organizaciones";
import type { Organization } from "@/modules/organizaciones/interfaces/organizacion.interface";

const props = defineProps<{
  organizations: Organization[];
}>();

const headers = ["Organización", "Administrador", "Usuarios", "Estado"];
</script>

<template>
  <section
    aria-label="Lista de organizaciones"
    class="rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden"
  >
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-surface-container-low border-b border-outline-variant">
            <th
              v-for="header in headers"
              :key="header"
              scope="col"
              class="py-gutter-md px-gutter-lg font-label text-label-md text-on-surface-variant"
            >
              {{ header }}
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-outline-variant">
          <tr v-if="props.organizations.length === 0">
            <td colspan="4" class="py-gutter-xl px-gutter-lg text-center font-body text-body-md text-on-surface-variant">
              No se encontraron organizaciones.
            </td>
          </tr>

          <tr
            v-for="organization in props.organizations"
            :key="organization.id"
            class="hover:bg-surface-container-low/50 transition-colors"
          >
            <td class="py-gutter-md px-gutter-lg">
              <div class="flex items-center gap-gutter-md">
                <span class="w-9 h-9 rounded-md bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0">
                  <MaterialIcon :name="ORGANIZATION_ICON" size="15px" />
                </span>
                <div class="flex flex-col">
                  <span class="font-title text-title-md text-on-surface">{{ organization.name }}</span>
                  <span class="font-mono text-mono-sm text-on-surface-variant">{{ organization.domain }}</span>
                </div>
              </div>
            </td>

            <td class="py-gutter-md px-gutter-lg">
              <div class="flex flex-col">
                <span class="font-body text-body-md text-on-surface">{{ organization.adminName }}</span>
                <span class="font-body text-body-sm text-on-surface-variant">{{ organization.adminEmail }}</span>
              </div>
            </td>

            <td class="py-gutter-md px-gutter-lg">
              <span class="font-mono text-mono-md text-on-surface tabular-nums">
                {{ organization.usersCount }} usuarios
              </span>
            </td>

            <td class="py-gutter-md px-gutter-lg">
              <AppBadge :tone="ORGANIZATION_STATUS_BADGE[organization.status].tone">
                {{ ORGANIZATION_STATUS_BADGE[organization.status].label }}
              </AppBadge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
