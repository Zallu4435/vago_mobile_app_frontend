import { useClerk } from "@clerk/clerk-expo";
import { Alert, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useRouter } from "expo-router";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/sign-out-button.styles";

export const SignOutButton = ({
  variant = "icon",
  style = {},
  onSignOutComplete,
}) => {
  const { signOut } = useClerk();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignOut = async () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out? Your data will be saved and you can sign back in anytime.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            try {
              setIsLoading(true);

              // Optional: Clear any local app state here

              await signOut();

              // Call optional callback
              onSignOutComplete?.();

            } catch (error) {
              console.error("Sign out error:", error);
              Alert.alert(
                "Sign Out Failed",
                "Unable to sign out at this time. Please try again.",
                [{ text: "OK" }]
              );
            } finally {
              setIsLoading(false);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  // Render different variants
  const renderContent = () => {
    if (isLoading) {
      return <ActivityIndicator size="small" color={COLORS.error} />;
    }

    switch (variant) {
      case "button":
        return (
          <>
            <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
            <Text style={styles.buttonText}>Sign Out</Text>
          </>
        );

      case "text":
        return (
          <Text style={styles.textOnly}>Sign Out</Text>
        );

      case "icon":
      default:
        return <Ionicons name="log-out-outline" size={22} color={COLORS.error} />;
    }
  };

  const getButtonStyle = () => {
    switch (variant) {
      case "button":
        return styles.buttonVariant;
      case "text":
        return styles.textVariant;
      case "icon":
      default:
        return styles.iconVariant;
    }
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={handleSignOut}
      disabled={isLoading}
      activeOpacity={0.7}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

export default SignOutButton;
