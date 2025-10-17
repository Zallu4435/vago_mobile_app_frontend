import { useUser } from "@clerk/clerk-expo";
import { Redirect } from "expo-router";
import { Stack } from "expo-router/stack";
import { View, ActivityIndicator, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Layout() {
  const { isSignedIn, isLoaded } = useUser();

  // Enhanced loading state with branded loader
  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingContent}>
          {/* App Logo/Icon */}
          <View style={styles.logoContainer}>
            <Ionicons name="wallet" size={64} color="#6366F1" />
          </View>

          {/* Loading Spinner */}
          <ActivityIndicator size="large" color="#6366F1" style={styles.spinner} />

          {/* Loading Text */}
          <Text style={styles.loadingText}>Loading your account...</Text>
        </View>

        {/* Bottom Branding */}
        <View style={styles.brandingContainer}>
          <Text style={styles.appName}>Expense Tracker</Text>
          <Text style={styles.tagline}>Manage your finances with ease</Text>
        </View>
      </View>
    );
  }

  // Redirect to sign-in if not authenticated
  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  // Main app navigation
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        gestureEnabled: true,
        gestureDirection: "horizontal",
      }}
    />
  );
}

const styles = {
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
    bottom: 40,
    alignItems: "center",
  },

  appName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 6,
    letterSpacing: 0.5,
  },

  tagline: {
    fontSize: 13,
    fontWeight: "500",
    color: "#94A3B8",
    letterSpacing: 0.2,
  },
};
