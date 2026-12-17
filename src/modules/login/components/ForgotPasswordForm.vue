<script setup lang="ts">
import AppButton from "@/shared/components/button/AppButton.vue";
import AppInput from "@/shared/components/input/AppInput.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  isLoading: boolean;
}>();

const emit = defineEmits<{
  submit: [email: string];
}>();

const email = defineModel<string>({ default: "" });

const handleSubmit = (): void => {
  emit("submit", email.value);
};
</script>

<template>
  <div class="flex flex-col gap-gutter-lg">
    <form class="flex flex-col gap-gutter-lg" @submit.prevent="handleSubmit">
      <AppInput
        id="forgot-email"
        v-model="email"
        type="email"
        label="Correo electrónico registrado"
        placeholder="nombre@organizacion.co"
        icon="mail"
        autocomplete="email"
        required
      />

      <AppButton type="submit" variant="primary" block :disabled="props.isLoading">
        <MaterialIcon name="send" size="18px" />
        <span>{{ props.isLoading ? "Enviando..." : "Enviar enlace de recuperación" }}</span>
      </AppButton>
    </form>

  </div>
</template>
