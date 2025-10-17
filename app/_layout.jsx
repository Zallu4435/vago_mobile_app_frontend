import { Slot } from "expo-router";
import SafeScreen from "@/components/SafeScreen";
import { ClerkProvider, ClerkLoaded, ClerkLoading } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { StatusBar } from "expo-status-bar";
import Constants from "expo-constants";
import { View, ActivityIndicator, Text, useColorScheme } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { useUser } from "@clerk/clerk-expo";
import { useSettings } from "../hooks/useSettings";
import { THEMES } from "../constants/colors";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const publishableKey =
    process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ??
    Constants.expoConfig?.extra?.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

  useEffect(() => {
    // Hide splash screen after a brief delay
    const timer = setTimeout(() => {
      SplashScreen.hideAsync();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Error handling for missing Clerk key
  if (!publishableKey) {
    return (
      <SafeScreen>
        <View style={styles.errorContainer}>
          <View style={styles.errorIcon}>
            <Ionicons name="warning" size={48} color="#EF4444" />
          </View>
          <Text style={styles.errorTitle}>Configuration Error</Text>
          <Text style={styles.errorMessage}>
            Clerk publishable key is missing. Please check your environment configuration.
          </Text>
        </View>
        <StatusBar style="dark" />
      </SafeScreen>
    );
  }

  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>
      <AppShell />
    </ClerkProvider>
  );
}

function AppShell() {
  const { user } = useUser();
  const { settings } = useSettings(user?.id);
  const scheme = useColorScheme();
  const theme =
    settings?.theme === 'light'
      ? THEMES.light
      : settings?.theme === 'dark'
      ? THEMES.dark
      : scheme === 'dark'
      ? THEMES.dark
      : THEMES.light;

  return (
    <SafeScreen>
      {/* Loading State */}
      <ClerkLoading>
        <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
          <View style={styles.loadingContent}>
            {/* App Logo */}
            <View style={styles.logoContainer}>
              <Ionicons name="wallet" size={64} color={theme.primary} />
            </View>

            {/* Animated Loader */}
            <ActivityIndicator size="large" color={theme.primary} style={styles.spinner} />

            {/* Loading Text */}
            <Text style={[styles.loadingText, { color: theme.textLight }]}>Initializing app...</Text>
          </View>

          {/* App Branding */}
          <View style={styles.brandingContainer}>
            <Text style={[styles.appName, { color: theme.text }]}>Expense Tracker</Text>
            <Text style={[styles.tagline, { color: theme.textLight }]}>Your personal finance companion</Text>
          </View>
        </View>
      </ClerkLoading>

      {/* Main App Content */}
      <ClerkLoaded>
        <Slot />
      </ClerkLoaded>

      <StatusBar
        style={
          settings?.theme === 'dark' || (settings?.theme !== 'light' && scheme === 'dark') ? 'light' : 'dark'
        }
        translucent={false}
        backgroundColor={theme.background}
      />
    </SafeScreen>
  );
}

const styles = {
  // Loading Container
  loadingContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  loadingContent: {
    alignItems: "center",
    marginBottom: 100,
  },

  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },

  spinner: {
    marginBottom: 20,
  },

  loadingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748B",
    letterSpacing: 0.3,
  },

  brandingContainer: {
    position: "absolute",
    bottom: 60,
    alignItems: "center",
  },

  appName: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 8,
    letterSpacing: 0.5,
  },

  tagline: {
    fontSize: 14,
    fontWeight: "500",
    color: "#94A3B8",
    letterSpacing: 0.2,
  },

  // Error Container
  errorContainer: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },

  errorIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },

  errorTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 12,
    letterSpacing: 0.3,
    textAlign: "center",
  },

  errorMessage: {
    fontSize: 15,
    fontWeight: "500",
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 320,
  },
};
