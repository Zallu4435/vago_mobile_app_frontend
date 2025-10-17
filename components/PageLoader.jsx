import { View, ActivityIndicator, Text, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";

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
              <Ionicons name="wallet" size={48} color="#FF9800" />
            </View>
          </View>
        )}

        {/* Spinner */}
        <ActivityIndicator 
          size="large" 
          color="#FF9800" 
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

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#FFFBF5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  content: {
    alignItems: "center",
    justifyContent: "center",
  },

  logoContainer: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 28,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },

  logoInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  spinner: {
    marginBottom: 18,
  },

  loadingText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#8D6E63",
    letterSpacing: 0.3,
    marginBottom: 20,
    textAlign: "center",
  },

  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#FF9800",
  },
};

export default PageLoader;
