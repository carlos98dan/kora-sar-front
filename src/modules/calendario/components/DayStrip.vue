<script setup lang="ts">
import { computed } from "vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import { dayOfMonth, todayIsoDate, weekdayShortLabel } from "@/shared/utils/date";

const props = defineProps<{
  days: string[];
  selectedDate: string;
  weekLabel: string;
}>();

const emit = defineEmits<{
  select: [isoDate: string];
  previousWeek: [];
  nextWeek: [];
}>();

const todayIso = todayIsoDate();

const items = computed(() =>
  props.days.map((day) => ({
    iso: day,
    weekday: weekdayShortLabel(day),
    dayNumber: dayOfMonth(day),
  })),
);
</script>

<template>
  <div class="flex flex-col gap-gutter-sm">
    <div class="flex items-center justify-between px-gutter-xs">
      <button
        type="button"
        aria-label="Semana anterior"
        class="w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer text-on-surface-variant hover:bg-surface-container-low transition-colors duration-state-change"
        @click="emit('previousWeek')"
      >
        <MaterialIcon name="chevron_left" size="18px" />
      </button>

      <span class="font-label text-label-lg text-on-surface tabular-nums">{{ props.weekLabel }}</span>

      <button
        type="button"
        aria-label="Semana siguiente"
        class="w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer text-on-surface-variant hover:bg-surface-container-low transition-colors duration-state-change"
        @click="emit('nextWeek')"
      >
        <MaterialIcon name="chevron_right" size="18px" />
      </button>
    </div>

    <div
      role="group"
      aria-label="Selector de día"
      class="grid grid-cols-7 gap-gutter-xs p-gutter-sm rounded-xl bg-surface-container-lowest border border-outline-variant"
    >
      <button
        v-for="day in items"
        :key="day.iso"
        type="button"
        :aria-pressed="day.iso === props.selectedDate"
        :class="[
          'py-gutter-sm rounded-lg flex flex-col items-center gap-gutter-xs cursor-pointer transition-colors duration-state-change',
          day.iso === props.selectedDate ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-low',
        ]"
        @click="emit('select', day.iso)"
      >
        <span class="font-label text-label-sm">{{ day.iso === todayIso ? 'Hoy' : day.weekday }}</span>
        <span class="font-label text-label-md tabular-nums">{{ day.dayNumber }}</span>
      </button>
    </div>
  </div>
</template>
