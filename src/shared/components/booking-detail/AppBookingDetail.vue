<script setup lang="ts">
import AppBadge from "@/shared/components/badge/AppBadge.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";
import {
  BOOKING_STATUS_BADGE,
  PARTICIPANT_STATUS_BADGE,
} from "@/shared/constants/booking";
import type { BookingDetail } from "@/shared/interfaces/booking.interface";

const props = defineProps<{
  detail: BookingDetail;
}>();

const emit = defineEmits<{
  back: [];
}>();
</script>

<template>
  <div class="flex flex-col gap-gutter-xl">
    <header class="flex flex-wrap items-center justify-between gap-gutter-md">
      <div class="flex flex-wrap items-center gap-gutter-md">
        <button
          type="button"
          class="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container font-label text-label-md cursor-pointer transition-colors duration-state-change"
          @click="emit('back')"
        >
          <MaterialIcon name="arrow_back" size="16px" />
          <span>Volver</span>
        </button>
        <span class="font-mono text-mono-md text-on-surface-variant tabular-nums">#{{ props.detail.code }}</span>
      </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-gutter-xl items-start">
      <div class="flex flex-col gap-gutter-xl min-w-0">
        <section aria-label="Resumen de la reserva" class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-lg">
          <AppBadge :tone="BOOKING_STATUS_BADGE[props.detail.status].tone" class="self-start">
            {{ BOOKING_STATUS_BADGE[props.detail.status].label }}
          </AppBadge>

          <div class="flex flex-col gap-gutter-xs">
            <h1 class="font-headline text-headline-lg text-on-surface text-balance">{{ props.detail.title }}</h1>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">{{ props.detail.description }}</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md p-gutter-lg rounded-lg bg-surface-container-low border border-outline-variant">
            <div class="flex items-center gap-gutter-md">
              <span class="w-9 h-9 rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-primary shrink-0">
                <MaterialIcon name="calendar_today" size="18px" />
              </span>
              <div class="flex flex-col">
                <span class="font-label text-label-sm text-on-surface-variant">Fecha</span>
                <span class="font-title text-title-md text-on-surface">{{ props.detail.dateLabel }}</span>
              </div>
            </div>

            <div class="flex items-center gap-gutter-md">
              <span class="w-9 h-9 rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-primary shrink-0">
                <MaterialIcon name="schedule" size="18px" />
              </span>
              <div class="flex flex-col">
                <span class="font-label text-label-sm text-on-surface-variant">Franja horaria</span>
                <span class="font-mono text-mono-md text-on-surface tabular-nums">{{ props.detail.timeLabel }}</span>
              </div>
            </div>

            <div class="flex items-center gap-gutter-md">
              <span class="w-9 h-9 rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-primary shrink-0">
                <MaterialIcon name="repeat" size="18px" />
              </span>
              <div class="flex flex-col">
                <span class="font-label text-label-sm text-on-surface-variant">Frecuencia</span>
                <span class="font-body text-body-md text-on-surface">{{ props.detail.frequency }}</span>
              </div>
            </div>
          </div>

          <span class="font-body text-body-sm text-on-surface-variant">Creada el {{ props.detail.createdAtLabel }}</span>
        </section>

        <section aria-label="Equipamiento" class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-md">
          <h2 class="font-headline text-headline-md text-on-surface">Equipamiento incluido</h2>
          <div class="flex flex-wrap items-center gap-gutter-sm">
            <span
              v-for="item in props.detail.equipment"
              :key="item"
              class="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md"
            >
              {{ item }}
            </span>
          </div>
        </section>

        <section aria-label="Participantes" class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-lg">
          <div class="flex items-center justify-between gap-gutter-md">
            <h2 class="font-headline text-headline-md text-on-surface">Responsable y asistentes</h2>
            <span class="font-mono text-mono-md text-on-surface-variant tabular-nums">
              {{ props.detail.participants.length }} / {{ props.detail.resource.capacity }} cupos
            </span>
          </div>

          <ul class="divide-y divide-outline-variant">
            <li
              v-for="participant in props.detail.participants"
              :key="participant.email"
              class="py-gutter-md flex items-center justify-between gap-gutter-md"
            >
              <div class="flex flex-col min-w-0">
                <span class="font-title text-title-md text-on-surface truncate">{{ participant.name }}</span>
                <span class="font-body text-body-sm text-on-surface-variant truncate">{{ participant.email }}</span>
              </div>
              <AppBadge :tone="PARTICIPANT_STATUS_BADGE[participant.status].tone">
                {{ PARTICIPANT_STATUS_BADGE[participant.status].label }}
              </AppBadge>
            </li>
          </ul>
        </section>
      </div>

      <aside aria-label="Recurso reservado" class="p-gutter-xl rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-col gap-gutter-lg">
        <div class="flex items-center gap-gutter-md">
          <span class="w-11 h-11 rounded-lg bg-primary-tint text-on-primary-tint flex items-center justify-center shrink-0">
            <MaterialIcon :name="props.detail.resource.icon" size="18px" />
          </span>
          <div class="flex flex-col min-w-0">
            <span class="font-label text-label-sm text-on-surface-variant">Recurso reservado</span>
            <h2 class="font-headline text-headline-md text-on-surface truncate">{{ props.detail.resource.name }}</h2>
          </div>
        </div>

        <dl class="p-gutter-md rounded-lg bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-sm">
          <div class="flex items-center justify-between gap-gutter-md">
            <dt class="font-body text-body-sm text-on-surface-variant">Tipo</dt>
            <dd class="font-label text-label-md text-on-surface">{{ props.detail.resource.typeLabel }}</dd>
          </div>
          <div class="flex items-center justify-between gap-gutter-md">
            <dt class="font-body text-body-sm text-on-surface-variant">Ubicación</dt>
            <dd class="font-label text-label-md text-on-surface text-right">{{ props.detail.resource.location }}</dd>
          </div>
          <div class="flex items-center justify-between gap-gutter-md">
            <dt class="font-body text-body-sm text-on-surface-variant">Capacidad máx.</dt>
            <dd class="font-mono text-mono-md text-on-surface tabular-nums">{{ props.detail.resource.capacity }} personas</dd>
          </div>
        </dl>
      </aside>
    </div>
  </div>
</template>
