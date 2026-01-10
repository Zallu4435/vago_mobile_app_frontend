import { useUser } from "@clerk/clerk-expo";
import { Redirect } from "expo-router";
import { Stack } from "expo-router/stack";
import { View, ActivityIndicator, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "@/assets/styles/main-layout.styles";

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


