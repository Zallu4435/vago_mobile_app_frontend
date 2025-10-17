import { Platform } from "react-native";
import Constants from "expo-constants";

// Prefer an explicit env override for physical devices or custom hosts
const ENV_API_BASE =
  process.env.EXPO_PUBLIC_API_URL || Constants.expoConfig?.extra?.EXPO_PUBLIC_API_URL;

// Defaults for production deployment
const DEFAULT_API_BASE = "https://vago-mobile-app-backend.onrender.com";

export const API_URL = `${ENV_API_BASE || DEFAULT_API_BASE}/api`;

// Dev-only: surface the resolved API base in logs to diagnose connectivity
if (__DEV__) {
  // eslint-disable-next-line no-console
  console.log("[API] Base URL:", ENV_API_BASE || DEFAULT_API_BASE);
}
