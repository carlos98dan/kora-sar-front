<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <section class="p-section flex flex-col gap-gutter-md">
    <h1 class="font-headline text-headline-lg text-on-surface">{{ title }}</h1>
    <p class="font-body text-body-md text-on-surface-variant">Módulo en construcción.</p>
  </section>
</template>
