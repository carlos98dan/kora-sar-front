<script setup lang="ts">
import { computed } from "vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import BookingBlock from "@/modules/calendario/components/BookingBlock.vue";
import { RESOURCE_TYPE_META } from "@/modules/calendario/constants/calendario";
import type { Booking, Resource } from "@/modules/calendario/interfaces/calendario.interface";

const props = defineProps<{
  resource: Resource;
  bookings: Booking[];
  hourCount: number;
}>();

const emit = defineEmits<{
  select: [bookingId: string];
}>();

const rowStyle = computed(() => ({
  gridTemplateColumns: "224px 1fr",
}));

const slotStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.hourCount}, minmax(0, 1fr))`,
}));
</script>

<template>
  <div class="grid" :style="rowStyle">
    <div class="px-gutter-lg py-gutter-lg border-r border-outline-variant flex items-center gap-gutter-sm min-w-0">
      <span class="w-8 h-8 rounded-md bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0">
        <MaterialIcon :name="RESOURCE_TYPE_META[props.resource.type].icon" size="15px" />
      </span>
      <div class="flex flex-col min-w-0">
        <span class="font-title text-title-md text-on-surface truncate">{{ props.resource.name }}</span>
        <span class="font-body text-body-sm text-on-surface-variant truncate">{{ props.resource.description }}</span>
      </div>
    </div>

    <div class="relative grid min-h-[76px]" :style="slotStyle">
      <div
        v-for="index in props.hourCount"
        :key="index"
        class="h-full border-r border-outline-variant last:border-r-0"
      ></div>

      <BookingBlock
        v-for="booking in props.bookings"
        :key="booking.id"
        :booking="booking"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>
