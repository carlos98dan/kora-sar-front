<script setup lang="ts">
import { RouterLink } from "vue-router";
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import { BOOKING_STATUS_BADGE, RESOURCE_TYPE_META } from "@/shared/constants/booking";
import type { Booking, Resource } from "@/shared/interfaces/booking.interface";
import { formatIsoDate } from "@/shared/utils/date";

const props = defineProps<{
  booking: Booking;
  resource: Resource | undefined;
}>();
</script>

<template>
  <tr class="hover:bg-surface-container-low/50 transition-colors">
    <td class="py-gutter-md px-gutter-lg">
      <span class="font-mono text-mono-md text-on-surface-variant tabular-nums">#{{ props.booking.code }}</span>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <div class="flex items-center gap-gutter-md">
        <span class="w-9 h-9 rounded-md bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0">
          <MaterialIcon :name="props.resource ? RESOURCE_TYPE_META[props.resource.type].icon : 'category'" size="15px" />
        </span>
        <div class="flex flex-col min-w-0">
          <span class="font-title text-title-md text-on-surface truncate">{{ props.booking.title }}</span>
          <span class="font-body text-body-sm text-on-surface-variant truncate">
            {{ props.resource?.name }} • {{ props.resource ? RESOURCE_TYPE_META[props.resource.type].label : "" }}
          </span>
        </div>
      </div>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <div class="flex flex-col">
        <span class="font-label text-label-md text-on-surface">{{ formatIsoDate(props.booking.date) }}</span>
        <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {{ props.booking.startTime }} – {{ props.booking.endTime }}
        </span>
      </div>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <span class="font-body text-body-md text-on-surface">{{ props.booking.owner }}</span>
    </td>

    <td class="py-gutter-md px-gutter-lg">
      <AppBadge :tone="BOOKING_STATUS_BADGE[props.booking.status].tone">
        {{ BOOKING_STATUS_BADGE[props.booking.status].label }}
      </AppBadge>
    </td>

    <td class="py-gutter-md px-gutter-lg text-right">
      <RouterLink
        :to="{ name: 'reserva-detalle', params: { id: props.booking.id } }"
        :aria-label="`Ver detalle #${props.booking.code}`"
        class="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-primary-tint hover:text-on-primary-tint transition-colors duration-state-change"
      >
        <MaterialIcon name="visibility" size="18px" />
      </RouterLink>
    </td>
  </tr>
</template>
