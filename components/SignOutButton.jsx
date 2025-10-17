import { useClerk } from "@clerk/clerk-expo";
import { Alert, Text, TouchableOpacity, ActivityIndicator, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useRouter } from "expo-router";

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
      return <ActivityIndicator size="small" color="#EF4444" />;
    }

    switch (variant) {
      case "button":
        return (
          <>
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
            <Text style={styles.buttonText}>Sign Out</Text>
          </>
        );
      
      case "text":
        return (
          <Text style={styles.textOnly}>Sign Out</Text>
        );
      
      case "icon":
      default:
        return <Ionicons name="log-out-outline" size={22} color="#EF4444" />;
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

const styles = {
  // Icon variant (circular button)
  iconVariant: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  // Button variant (with text)
  buttonVariant: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#FEE2E2",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#FECACA",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#EF4444",
    letterSpacing: 0.3,
  },

  // Text variant (minimal)
  textVariant: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  textOnly: {
    fontSize: 15,
    fontWeight: "600",
    color: "#EF4444",
    letterSpacing: 0.2,
  },
};

export default SignOutButton;
