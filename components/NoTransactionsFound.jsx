import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";

const NoTransactionsFound = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Illustration Area */}
      <View style={styles.illustrationContainer}>
        <View style={styles.iconCircle}>
          <View style={styles.iconInnerCircle}>
            <Ionicons name="receipt-outline" size={40} color="#FF9800" />
          </View>
        </View>
        
        {/* Decorative Elements */}
        <View style={styles.decorativeElements}>
          <View style={[styles.decorativeDot, { top: 15, left: 15, backgroundColor: "#DCFCE7" }]} />
          <View style={[styles.decorativeDot, { bottom: 25, right: 20, backgroundColor: "#FEE2E2" }]} />
          <View style={[styles.decorativeDot, { top: 35, right: 25, backgroundColor: "#FFF3E0" }]} />
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>No Transactions Yet</Text>
        <Text style={styles.description}>
          Start managing your finances by creating your first transaction. Track expenses and income to gain insights.
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => router.push("/create")}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={18} color="#FFF" />
          <Text style={styles.primaryButtonText}>Add Transaction</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton}
          activeOpacity={0.8}
        >
          <Ionicons name="bulb-outline" size={18} color="#FF9800" />
          <Text style={styles.secondaryButtonText}>Learn More</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Tips */}
      <View style={styles.tipsSection}>
        <View style={styles.tipItem}>
          <View style={styles.tipIcon}>
            <Ionicons name="flash" size={12} color="#F59E0B" />
          </View>
          <Text style={styles.tipText}>Quick add with one tap</Text>
        </View>
        <View style={styles.tipItem}>
          <View style={styles.tipIcon}>
            <Ionicons name="repeat" size={12} color="#FF9800" />
          </View>
          <Text style={styles.tipText}>Set up recurring payments</Text>
        </View>
        <View style={styles.tipItem}>
          <View style={styles.tipIcon}>
            <Ionicons name="stats-chart" size={12} color="#22C55E" />
          </View>
          <Text style={styles.tipText}>Track spending insights</Text>
        </View>
      </View>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 32,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginHorizontal: 16,
    marginTop: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  // Illustration
  illustrationContainer: {
    position: "relative",
    marginBottom: 24,
    alignItems: "center",
  },

  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },

  iconInnerCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  decorativeElements: {
    position: "absolute",
    width: 150,
    height: 150,
  },

  decorativeDot: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    opacity: 0.6,
  },

  // Content
  content: {
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4E342E",
    marginBottom: 10,
    letterSpacing: 0.3,
    textAlign: "center",
  },

  description: {
    fontSize: 13,
    fontWeight: "500",
    color: "#8D6E63",
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 280,
    paddingHorizontal: 4,
  },

  // Actions
  actions: {
    width: "100%",
    gap: 10,
    marginBottom: 24,
  },

  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FF9800",
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 14,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  primaryButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },

  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FFFBF5",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  secondaryButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FF9800",
    letterSpacing: 0.2,
  },

  // Tips Section
  tipsSection: {
    width: "100%",
    backgroundColor: "#FFFBF5",
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  tipItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  tipIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  tipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
    letterSpacing: 0.2,
  },
};

export default NoTransactionsFound;
