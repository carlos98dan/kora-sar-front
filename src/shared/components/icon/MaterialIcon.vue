<script setup lang="ts">
/* El tamaño va en línea porque la hoja de Google Fonts fija 24px sin capa y anula las utilidades de Tailwind */
withDefaults(defineProps<{ name: string; size?: string; filled?: boolean }>(), {
  size: "inherit",
  filled: false,
});
</script>

<template>
  <span
    class="material-symbols-outlined"
    aria-hidden="true"
    :style="{
      fontSize: size,
      fontVariationSettings: filled ? `'FILL' 1` : undefined,
    }"
    >{{ name }}</span
  >
</template>
