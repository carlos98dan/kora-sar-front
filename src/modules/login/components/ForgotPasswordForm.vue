<script setup lang="ts">
import { ref } from "vue";
import AppAlert from "@/shared/components/alert/AppAlert.vue";
import AppButton from "@/shared/components/button/AppButton.vue";
import AppInput from "@/shared/components/input/AppInput.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  isLoading: boolean;
  isSent: boolean;
  errorMessage: string | null;
}>();

const emit = defineEmits<{
  submit: [email: string];
}>();

const email = ref("");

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

      <AppAlert
        v-if="props.errorMessage"
        variant="error"
        title="Error al enviar el enlace"
        :message="props.errorMessage"
      />

      <AppButton type="submit" variant="primary" block :disabled="props.isLoading">
        <MaterialIcon name="send" size="18px" />
        <span>{{ props.isLoading ? "Enviando..." : "Enviar enlace de recuperación" }}</span>
      </AppButton>
    </form>

    <AppAlert
      v-if="props.isSent"
      variant="success"
      title="Enlace enviado"
      message="Revisa tu bandeja de entrada para continuar con el cambio de contraseña."
    />
  </div>
</template>
