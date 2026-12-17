import { defineStore } from "pinia";
import { ref } from "vue";
import type { OverlayFrame } from "@/modules/login/interfaces/login-transition.interface";

const CHECK_DELAY_MS = 260;
const FULLSCREEN_DELAY_MS = 1800;
const FULLSCREEN_DURATION_MS = 700;
const LOGOUT_HOLD_MS = 700;
const COLLAPSE_DURATION_MS = 700;

const viewportFrame = (): OverlayFrame => ({
  top: 0,
  left: 0,
  width: window.innerWidth,
  height: window.innerHeight,
  radius: 0,
});

export const useLoginTransitionStore = defineStore("login-transition", () => {
  const frame = ref<OverlayFrame | null>(null);
  const mode = ref<"login" | "logout">("login");
  const welcomeName = ref("");
  const isAuthenticated = ref(false);
  const isLoggingOut = ref(false);
  const pendingTimeouts: number[] = [];

  const schedule = (callback: () => void, delay: number): void => {
    pendingTimeouts.push(window.setTimeout(callback, delay));
  };

  const clearTimeouts = (): void => {
    pendingTimeouts.forEach((id) => window.clearTimeout(id));
    pendingTimeouts.length = 0;
  };

  /* Expande la imagen desde la tarjeta de login hasta toda la pantalla y después navega. */
  const start = (
    name: string,
    from: OverlayFrame,
    card: OverlayFrame,
    navigate: () => Promise<unknown>,
  ): void => {
    clearTimeouts();
    mode.value = "login";
    welcomeName.value = name;
    isAuthenticated.value = false;
    frame.value = from;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        frame.value = card;
      });
    });

    schedule(() => {
      isAuthenticated.value = true;
    }, CHECK_DELAY_MS);

    schedule(() => {
      frame.value = viewportFrame();
    }, FULLSCREEN_DELAY_MS);

    schedule(async () => {
      await navigate();
      frame.value = null;
    }, FULLSCREEN_DELAY_MS + FULLSCREEN_DURATION_MS);
  };

  /* Cubre la pantalla con la imagen, cierra la sesión y navega al login. */
  const startLogout = (navigate: () => Promise<unknown>): void => {
    clearTimeouts();
    mode.value = "logout";
    welcomeName.value = "";
    isAuthenticated.value = false;
    isLoggingOut.value = true;
    frame.value = viewportFrame();

    schedule(async () => {
      await navigate();
    }, LOGOUT_HOLD_MS);
  };

  /* Contrae la imagen hasta la tarjeta de login ya montada y libera la vista al terminar. */
  const collapseTo = (target: OverlayFrame, onDone: () => void): void => {
    frame.value = target;

    schedule(() => {
      frame.value = null;
      isLoggingOut.value = false;
      onDone();
    }, COLLAPSE_DURATION_MS);
  };

  return {
    frame,
    mode,
    welcomeName,
    isAuthenticated,
    isLoggingOut,
    start,
    startLogout,
    collapseTo,
  };
});
