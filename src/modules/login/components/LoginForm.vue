<script setup lang="ts">
import { ref } from "vue";
import type { LoginCredentials } from "@/modules/login/interfaces/auth.interface";
import AppButton from "@/shared/components/button/AppButton.vue";
import AppCheckbox from "@/shared/components/checkbox/AppCheckbox.vue";
import AppInput from "@/shared/components/input/AppInput.vue";
import MaterialIcon from "@/shared/components/icon/MaterialIcon.vue";

const props = defineProps<{
  isLoading: boolean;
}>();

const emit = defineEmits<{
  submit: [credentials: LoginCredentials];
  forgotPassword: [];
}>();

const email = ref("");
const password = ref("");
const rememberSession = ref(true);
const showPassword = ref(false);

const handleSubmit = (): void => {
  emit("submit", {
    email: email.value,
    password: password.value,
    rememberSession: rememberSession.value,
  });
};
</script>

<template>
  <form class="flex flex-col gap-gutter-lg" @submit.prevent="handleSubmit">
    <AppInput
      id="login-email"
      v-model="email"
      type="email"
      label="Correo electrónico"
      placeholder="nombre@organizacion.co"
      icon="mail"
      autocomplete="email"
      required
    />

    <AppInput
      id="login-password"
      v-model="password"
      :type="showPassword ? 'text' : 'password'"
      label="Contraseña"
      placeholder="Ingresa tu contraseña"
      icon="lock"
      autocomplete="current-password"
      required
    >
      <template #trailing>
        <AppButton
          variant="icon"
          :aria-label="showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'"
          @click="showPassword = !showPassword"
        >
          <MaterialIcon :name="showPassword ? 'visibility_off' : 'visibility'" size="15px" />
        </AppButton>
      </template>
    </AppInput>

    <div class="flex items-center justify-between gap-gutter-md">
      <AppCheckbox id="remember-session" v-model="rememberSession" label="Recordar sesión" />

      <AppButton variant="link" @click="emit('forgotPassword')">
        <span>¿Olvidaste tu contraseña?</span>
      </AppButton>
    </div>

    <AppButton type="submit" variant="primary" block :disabled="props.isLoading">
      <MaterialIcon
        :name="props.isLoading ? 'progress_activity' : 'login'"
        size="18px"
        :class="props.isLoading ? 'animate-kora-spin' : ''"
      />
      <span>{{ props.isLoading ? "Verificando credenciales..." : "Iniciar sesión" }}</span>
    </AppButton>
  </form>
</template>
