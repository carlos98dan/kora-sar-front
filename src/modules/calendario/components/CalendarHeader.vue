<script setup lang="ts">
import AppDateStepper from "@/shared/components/date-stepper/AppDateStepper.vue";
import AppSegmentedControl from "@/shared/components/segmented-control/AppSegmentedControl.vue";
import { CALENDAR_VIEW_OPTIONS } from "@/modules/calendario/constants/calendario";

const props = defineProps<{
  dateLabel: string;
}>();

const emit = defineEmits<{
  previous: [];
  next: [];
}>();

const view = defineModel<string>("view", { required: true });
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-gutter-lg">
    <div class="flex flex-col gap-gutter-xs">
      <h1 class="font-headline text-headline-lg text-on-surface text-balance">Calendario de recursos</h1>
      <p class="font-body text-body-md text-on-surface-variant">Disponibilidad y reservas por franja horaria</p>
    </div>

    <div class="flex flex-wrap items-center gap-gutter-md">
      <AppDateStepper
        :label="props.dateLabel"
        previous-label="Día anterior"
        next-label="Día siguiente"
        @previous="emit('previous')"
        @next="emit('next')"
      />

      <AppSegmentedControl v-model="view" label="Vista del calendario" :options="CALENDAR_VIEW_OPTIONS" />
    </div>
  </div>
</template>
