import { ref, computed } from "vue";
import { defineStore } from "pinia";

type ThemeClasses = {
  bgMain: string;
  bgSecondary: string;
  bgTertiary: string;
  bgDark: string;
  textMain: string;
  textSecondary: string;
  textDark: string;
  borderMain: string;
  borderDark: string;
  icon: string;
  hover: string;
};

export const getTheme = () => {
  const theme = localStorage.getItem("theme");
  if (theme) {
    return theme;
  }
  return "bocchi";
};

export const useThemeStore = defineStore("theme", () => {
  const theme = ref(localStorage.getItem("theme") || "bocchi");

  const themeClasses = computed<ThemeClasses>(() => {
    switch (theme.value) {
      case "ryo":
        return {
          bgMain: "bg-color-main-ryo",
          bgSecondary: "bg-color-secondary-ryo",
          bgTertiary: "bg-color-tertiary-ryo",
          bgDark: "bg-color-dark-ryo",
          textMain: "text-color-main-ryo",
          textSecondary: "text-color-secondary-ryo",
          textDark: "text-color-dark-ryo",
          borderMain: "border-color-main-ryo",
          borderDark: "border-color-dark-ryo",
          icon: "icon-ryo",
          hover: "hover-ryo",
        };
      case "nijika":
        return {
          bgMain: "bg-color-main-nijika",
          bgSecondary: "bg-color-secondary-nijika",
          bgTertiary: "bg-color-tertiary-nijika",
          bgDark: "bg-color-dark-nijika",
          textMain: "text-color-main-nijika",
          textSecondary: "text-color-secondary-nijika",
          textDark: "text-color-dark-nijika",
          borderMain: "border-color-main-nijika",
          borderDark: "border-color-dark-nijika",
          icon: "icon-nijika",
          hover: "hover-nijika",
        };
      case "kita":
        return {
          bgMain: "bg-color-main-kita",
          bgSecondary: "bg-color-secondary-kita",
          bgTertiary: "bg-color-tertiary-kita",
          bgDark: "bg-color-dark-kita",
          textMain: "text-color-main-kita",
          textSecondary: "text-color-secondary-kita",
          textDark: "text-color-dark-kita",
          borderMain: "border-color-main-kita",
          borderDark: "border-color-dark-kita",
          icon: "icon-kita",
          hover: "hover-kita",
        };
      default: // bocchi
        return {
          bgMain: "bg-color-main-bocchi",
          bgSecondary: "bg-color-secondary-bocchi",
          bgTertiary: "bg-color-tertiary-bocchi",
          bgDark: "bg-color-dark-bocchi",
          textMain: "text-color-main-bocchi",
          textSecondary: "text-color-secondary-bocchi",
          textDark: "text-color-dark-bocchi",
          borderMain: "border-color-main-bocchi",
          borderDark: "border-color-dark-bocchi",
          icon: "icon-bocchi",
          hover: "hover-bocchi",
        };
    }
  });

  return { theme, themeClasses };
});
