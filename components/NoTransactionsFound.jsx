import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/no-transactions-found.styles";

const NoTransactionsFound = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Illustration Area */}
      <View style={styles.illustrationContainer}>
        <View style={styles.iconCircle}>
          <View style={styles.iconInnerCircle}>
            <Ionicons name="receipt-outline" size={40} color={COLORS.primary} />
          </View>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorativeElements}>
          <View style={[styles.decorativeDot, { top: 15, left: 15, backgroundColor: COLORS.successBg }]} />
          <View style={[styles.decorativeDot, { bottom: 25, right: 20, backgroundColor: COLORS.errorBg }]} />
          <View style={[styles.decorativeDot, { top: 35, right: 25, backgroundColor: COLORS.primaryFaint }]} />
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
          <Ionicons name="add-circle" size={18} color={COLORS.white} />
          <Text style={styles.primaryButtonText}>Add Transaction</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.8}
        >
          <Ionicons name="bulb-outline" size={18} color={COLORS.primary} />
          <Text style={styles.secondaryButtonText}>Learn More</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Tips */}
      <View style={styles.tipsSection}>
        <View style={styles.tipItem}>
          <View style={styles.tipIcon}>
            <Ionicons name="flash" size={12} color={COLORS.warning} />
          </View>
          <Text style={styles.tipText}>Quick add with one tap</Text>
        </View>
        <View style={styles.tipItem}>
          <View style={styles.tipIcon}>
            <Ionicons name="repeat" size={12} color={COLORS.primary} />
          </View>
          <Text style={styles.tipText}>Set up recurring payments</Text>
        </View>
        <View style={styles.tipItem}>
          <View style={styles.tipIcon}>
            <Ionicons name="stats-chart" size={12} color={COLORS.success} />
          </View>
          <Text style={styles.tipText}>Track spending insights</Text>
        </View>
      </View>
    </View>
  );
};

export default NoTransactionsFound;
