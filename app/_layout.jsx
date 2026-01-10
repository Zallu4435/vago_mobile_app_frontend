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
import { THEMES, COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/root-layout.styles";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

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
            <Ionicons name="warning" size={48} color={COLORS.error} />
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
      <QueryClientProvider client={queryClient}>
        <AppShell />
      </QueryClientProvider>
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


