<script setup lang="ts" generic="T">
import type { DataTableColumn } from "@/shared/interfaces/data-table.interface";

const props = withDefaults(
  defineProps<{
    tableLabel: string;
    columns: DataTableColumn[];
    rows: T[];
    rowKey: (row: T) => string | number;
    emptyMessage?: string;
  }>(),
  { emptyMessage: "No hay registros para mostrar." },
);
</script>

<template>
  <section
    :aria-label="props.tableLabel"
    class="rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden"
  >
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-surface-container-low border-b border-outline-variant">
            <th
              v-for="column in props.columns"
              :key="column.key"
              scope="col"
              class="py-gutter-md px-gutter-lg font-label text-label-md text-on-surface-variant"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-outline-variant">
          <tr v-if="props.rows.length === 0">
            <td
              :colspan="props.columns.length"
              class="py-gutter-xl px-gutter-lg text-center font-body text-body-md text-on-surface-variant"
            >
              {{ props.emptyMessage }}
            </td>
          </tr>

          <template v-for="row in props.rows" v-else :key="props.rowKey(row)">
            <slot name="row" :row="row" />
          </template>
        </tbody>
      </table>
    </div>
  </section>
</template>
