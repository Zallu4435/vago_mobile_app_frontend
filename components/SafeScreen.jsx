import { View, Platform, KeyboardAvoidingView, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/safe-screen.styles";

const SafeScreen = ({
  children,
  backgroundColor = COLORS.background,
  edges = ["top", "bottom"],
  style = {},
  keyboardAware = false,
  scrollable = false,
  scrollViewProps = {},
}) => {
  const insets = useSafeAreaInsets();

  // Calculate padding based on edges prop
  const edgePadding = {
    paddingTop: edges.includes("top") ? insets.top : 0,
    paddingBottom: edges.includes("bottom") ? insets.bottom : 0,
    paddingLeft: edges.includes("left") ? insets.left : 0,
    paddingRight: edges.includes("right") ? insets.right : 0,
  };

  const containerStyle = {
    flex: 1,
    backgroundColor,
    ...edgePadding,
  };

  // Render scrollable version
  if (scrollable) {
    return (
      <View style={[styles.innerContainer, { backgroundColor }]}>
        <ScrollView
          style={[containerStyle, style]}
          contentContainerStyle={edgePadding}
          showsVerticalScrollIndicator={false}
          bounces={true}
          {...scrollViewProps}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  // Render keyboard-aware version
  if (keyboardAware) {
    return (
      <KeyboardAvoidingView
        style={[containerStyle, style]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {children}
      </KeyboardAvoidingView>
    );
  }

  // Default render
  return (
    <View style={[containerStyle, style]}>
      {children}
    </View>
  );
};

export default SafeScreen;
