// constants/colors.js
import { Appearance } from "react-native";

export const resolveTheme = (pref) => {
  if (pref === 'light') return THEMES.light;
  if (pref === 'dark') return THEMES.dark;
  const scheme = Appearance.getColorScheme?.() || 'light';
  return scheme === 'dark' ? THEMES.dark : THEMES.light;
};

const lightTheme = {
  primary: "#6366F1",
  background: "#F8FAFC",
  text: "#0F172A",
  border: "#E2E8F0",
  white: "#FFFFFF",
  textLight: "#64748B",
  expense: "#EF4444",
  income: "#22C55E",
  card: "#FFFFFF",
  shadow: "#000000",
};

const darkTheme = {
  primary: "#8B9CFF",
  background: "#0B1220",
  text: "#E5E7EB",
  border: "#1F2937",
  white: "#111827",
  textLight: "#9CA3AF",
  expense: "#F87171",
  income: "#34D399",
  card: "#111827",
  shadow: "#000000",
};

export const THEMES = { light: lightTheme, dark: darkTheme };

const scheme = Appearance.getColorScheme?.() || "light";
export const COLORS = scheme === "dark" ? THEMES.dark : THEMES.light;
