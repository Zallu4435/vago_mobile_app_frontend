import { View, ActivityIndicator, Text, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRef, useEffect } from "react";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/page-loader.styles";

const PageLoader = ({
  message = "Loading...",
  variant = "default",
  showDots = true,
  showLogo = false
}) => {
  // Animated values for pulsing dots
  const dot1Opacity = useRef(new Animated.Value(0.3)).current;
  const dot2Opacity = useRef(new Animated.Value(0.3)).current;
  const dot3Opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Create pulsing animation for dots
    const createPulse = (animatedValue, delay) => {
      return Animated.sequence([
        Animated.delay(delay),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0.3,
          duration: 400,
          useNativeDriver: true,
        }),
      ]);
    };

    const animation = Animated.loop(
      Animated.parallel([
        createPulse(dot1Opacity, 0),
        createPulse(dot2Opacity, 200),
        createPulse(dot3Opacity, 400),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Branded Logo */}
        {(variant === "branded" || showLogo) && (
          <View style={styles.logoContainer}>
            <View style={styles.logoInner}>
              <Ionicons name="wallet" size={48} color={COLORS.primary} />
            </View>
          </View>
        )}

        {/* Spinner */}
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.spinner}
        />

        {/* Loading Text */}
        <Text style={styles.loadingText}>{message}</Text>

        {/* Animated Dots */}
        {showDots && (
          <View style={styles.dotsContainer}>
            <Animated.View
              style={[
                styles.dot,
                { opacity: dot1Opacity }
              ]}
            />
            <Animated.View
              style={[
                styles.dot,
                { opacity: dot2Opacity }
              ]}
            />
            <Animated.View
              style={[
                styles.dot,
                { opacity: dot3Opacity }
              ]}
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default PageLoader;
