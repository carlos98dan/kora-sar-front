import { ref } from "vue";

const THEME_STORAGE_KEY = "kora-theme";

const applyTheme = (isDark: boolean): void => {
  document.documentElement.classList.toggle("dark", isDark);
};

const readStoredTheme = (): boolean => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch {
    return false;
  }
};

const storeTheme = (isDark: boolean): void => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // Almacenamiento no disponible: el tema solo dura la sesión actual
  }
};

export const useTheme = () => {
  const isDark = ref(readStoredTheme());
  applyTheme(isDark.value);

  const toggleTheme = (): void => {
    isDark.value = !isDark.value;
    applyTheme(isDark.value);
    storeTheme(isDark.value);
  };

  return { isDark, toggleTheme };
};
