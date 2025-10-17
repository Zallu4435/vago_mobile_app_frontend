import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useState } from "react";
import { API_URL } from "../../constants/api";
import { COLORS } from "../../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import OtherCategoryModal from "../../components/OtherCategoryModal";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSettings } from "../../hooks/useSettings";

const INITIAL_CATEGORIES = [
  { id: "food", name: "Food & Drinks", icon: "fast-food", color: "#F59E0B" },
  { id: "shopping", name: "Shopping", icon: "cart", color: "#EC4899" },
  { id: "transportation", name: "Transportation", icon: "car", color: "#3B82F6" },
  { id: "entertainment", name: "Entertainment", icon: "film", color: "#8B5CF6" },
  { id: "bills", name: "Bills", icon: "receipt", color: "#EF4444" },
  { id: "income", name: "Income", icon: "cash", color: "#22C55E" },
  { id: "other", name: "Other", icon: "ellipsis-horizontal", color: "#64748B" },
];

const CreateScreen = () => {
  const router = useRouter();
  const { user } = useUser();
  const { settings } = useSettings(user?.id);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isOtherModalVisible, setIsOtherModalVisible] = useState(false);
  const [isExpense, setIsExpense] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("completed");

  const handleCreate = async () => {
    if (!title.trim()) return Alert.alert("Error", "Please enter a transaction title");
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert("Error", "Please enter a valid amount");
      return;
    }
    if (!selectedCategory) return Alert.alert("Error", "Please select a category");

    setIsLoading(true);
    try {
      const formattedAmount = isExpense
        ? -Math.abs(parseFloat(amount))
        : Math.abs(parseFloat(amount));

      const response = await fetch(`${API_URL}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          title,
          amount: formattedAmount,
          category: selectedCategory,
          type: isExpense ? "expense" : "income",
          date: date.toISOString().slice(0, 10),
          status,
          notes: notes || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create transaction");
      }

      Alert.alert("Success", "Transaction created successfully");
      router.back();
    } catch (error) {
      Alert.alert("Error", error.message || "Failed to create transaction");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="close" size={28} color="#4E342E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Transaction</Text>
        <TouchableOpacity
          style={[styles.saveButton, isLoading && styles.saveButtonDisabled]}
          onPress={handleCreate}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFF" />
          ) : (
            <Ionicons name="checkmark-circle" size={28} color="#FFF" />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* TYPE SELECTOR CARDS */}
        <View style={styles.typeSection}>
          <TouchableOpacity
            style={[styles.typeCard, isExpense && styles.typeCardExpense]}
            onPress={() => setIsExpense(true)}
            activeOpacity={0.7}
          >
            <View style={[styles.typeIconContainer, isExpense && styles.typeIconContainerExpense]}>
            <Ionicons
              name="arrow-down-circle"
                size={32}
                color={isExpense ? "#FFF" : "#EF4444"}
            />
            </View>
            <Text style={[styles.typeLabel, isExpense && styles.typeLabelActive]}>
              Expense
            </Text>
            {isExpense && (
              <View style={styles.typeCheckmark}>
                <Ionicons name="checkmark-circle" size={22} color="#FFF" />
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.typeCard, !isExpense && styles.typeCardIncome]}
            onPress={() => setIsExpense(false)}
            activeOpacity={0.7}
          >
            <View style={[styles.typeIconContainer, !isExpense && styles.typeIconContainerIncome]}>
            <Ionicons
              name="arrow-up-circle"
                size={32}
                color={!isExpense ? "#FFF" : "#22C55E"}
            />
            </View>
            <Text style={[styles.typeLabel, !isExpense && styles.typeLabelActive]}>
              Income
            </Text>
            {!isExpense && (
              <View style={styles.typeCheckmark}>
                <Ionicons name="checkmark-circle" size={22} color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* AMOUNT INPUT CARD */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount</Text>
          <View style={styles.amountInputContainer}>
            <Text style={styles.currencySymbol}>{settings?.currency || "₹"}</Text>
          <TextInput
            style={styles.amountInput}
            placeholder="0.00"
              placeholderTextColor="#BCAAA4"
            value={amount}
            onChangeText={setAmount}
              keyboardType="decimal-pad"
          />
          </View>
        </View>

        {/* FORM CARD */}
        <View style={styles.formCard}>
          {/* TITLE INPUT */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Title</Text>
        <View style={styles.inputContainer}>
              <Ionicons name="create-outline" size={20} color="#8D6E63" />
          <TextInput
            style={styles.input}
                placeholder="e.g., Grocery shopping"
                placeholderTextColor="#A1887F"
            value={title}
            onChangeText={setTitle}
          />
            </View>
        </View>

          {/* DATE PICKER */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Date</Text>
            <TouchableOpacity
              style={styles.inputContainer}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color="#8D6E63" />
              <Text style={styles.dateText}>
                {date.toLocaleDateString("en-US", {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#A1887F" />
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="default"
                onChange={(e, d) => {
                  setShowDatePicker(Platform.OS === "ios");
                  if (d) setDate(d);
                }}
              />
            )}
          </View>

          {/* STATUS SELECTOR */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Status</Text>
            <View style={styles.statusGrid}>
              <TouchableOpacity
                style={[styles.statusChip, status === "completed" && styles.statusChipCompleted]}
                onPress={() => setStatus("completed")}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={status === "completed" ? "#FFF" : "#22C55E"}
                />
                <Text style={[styles.statusText, status === "completed" && styles.statusTextActive]}>
                  Completed
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.statusChip, status === "pending" && styles.statusChipPending]}
                onPress={() => setStatus("pending")}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="time-outline"
                  size={18}
                  color={status === "pending" ? "#FFF" : "#F59E0B"}
                />
                <Text style={[styles.statusText, status === "pending" && styles.statusTextActive]}>
                  Pending
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.statusChip, status === "cancelled" && styles.statusChipCancelled]}
                onPress={() => setStatus("cancelled")}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={status === "cancelled" ? "#FFF" : "#EF4444"}
                />
                <Text style={[styles.statusText, status === "cancelled" && styles.statusTextActive]}>
                  Cancelled
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* NOTES */}
          <View style={[styles.inputGroup, { marginBottom: 0 }]}>
            <Text style={styles.inputLabel}>Notes (optional)</Text>
            <View style={[styles.inputContainer, styles.notesContainer]}>
              <Ionicons name="document-text-outline" size={20} color="#8D6E63" style={styles.notesIcon} />
              <TextInput
                style={[styles.input, styles.notesInput]}
                placeholder="Add additional details..."
                placeholderTextColor="#A1887F"
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </View>
        </View>

        {/* CATEGORY SECTION */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryGrid}>
            {categories.map((category) => {
              const isSelected = selectedCategory === category.name;
              return (
            <TouchableOpacity
              key={category.id}
              style={[
                    styles.categoryCard,
                    isSelected && styles.categoryCardActive,
              ]}
              onPress={() => {
                if (category.name === "Other") {
                  setIsOtherModalVisible(true);
                  return;
                }
                setSelectedCategory(category.name);
              }}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.categoryIconContainer,
                      { backgroundColor: isSelected ? category.color : `${category.color}15` },
                    ]}
            >
              <Ionicons
                name={category.icon}
                      size={24}
                      color={isSelected ? "#FFF" : category.color}
              />
                  </View>
              <Text
                style={[
                      styles.categoryName,
                      isSelected && styles.categoryNameActive,
                ]}
                    numberOfLines={2}
              >
                {category.name}
              </Text>
                  {isSelected && (
                    <View style={[styles.categoryCheckmark, { backgroundColor: category.color }]}>
                      <Ionicons name="checkmark" size={12} color="#FFF" />
                    </View>
                  )}
            </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <OtherCategoryModal
        visible={isOtherModalVisible}
        onClose={() => setIsOtherModalVisible(false)}
        existingNames={categories.map((c) => c.name)}
        onConfirm={(name) => {
          const newCategory = {
            id: `custom-${Date.now()}`,
            name,
            icon: "pricetag-outline",
            color: "#FF9800",
          };
          setCategories((prev) => [
            newCategory,
            ...prev.filter((c) => c.id !== "other"),
            { id: "other", name: "Other", icon: "ellipsis-horizontal", color: "#64748B" },
          ]);
          setSelectedCategory(name);
          setIsOtherModalVisible(false);
        }}
      />

      {isLoading && (
        <View style={styles.loadingOverlay}>
        <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FF9800" />
            <Text style={styles.loadingText}>Creating transaction...</Text>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#FFFBF5",
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF9F0",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.3,
  },

  saveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FF9800",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  saveButtonDisabled: {
    opacity: 0.6,
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  // Type Section
  typeSection: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  typeCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 120,
    borderWidth: 2,
    borderColor: "#FFE0B2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    position: "relative",
  },

  typeCardExpense: {
    backgroundColor: "#EF4444",
    borderColor: "#EF4444",
  },

  typeCardIncome: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },

  typeIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  typeIconContainerExpense: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },

  typeIconContainerIncome: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },

  typeLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.3,
  },

  typeLabelActive: {
    color: "#FFFFFF",
  },

  typeCheckmark: {
    position: "absolute",
    top: 10,
    right: 10,
  },

  // Amount Card
  amountCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  amountLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
    marginBottom: 10,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },

  amountInputContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },

  currencySymbol: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FF9800",
    marginRight: 6,
    lineHeight: 36,
  },

  amountInput: {
    flex: 1,
    fontSize: 36,
    fontWeight: "800",
    color: "#4E342E",
    letterSpacing: -0.5,
    padding: 0,
    margin: 0,
    includeFontPadding: false,
    textAlignVertical: "bottom",
  },

  // Form Card
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  inputGroup: {
    marginBottom: 16,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
    marginBottom: 8,
    letterSpacing: 0.2,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBF5",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
    marginLeft: 10,
  },

  dateText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
    marginLeft: 10,
  },

  notesContainer: {
    height: 90,
    alignItems: "flex-start",
    paddingVertical: 14,
  },

  notesIcon: {
    alignSelf: "flex-start",
    marginTop: 2,
  },

  notesInput: {
    height: 62,
    textAlignVertical: "top",
    paddingTop: 0,
  },

  // Status Grid
  statusGrid: {
    flexDirection: "row",
    gap: 6,
  },

  statusChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    backgroundColor: "#FFFBF5",
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  statusChipCompleted: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },

  statusChipPending: {
    backgroundColor: "#F59E0B",
    borderColor: "#F59E0B",
  },

  statusChipCancelled: {
    backgroundColor: "#EF4444",
    borderColor: "#EF4444",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
  },

  statusTextActive: {
    color: "#FFFFFF",
  },

  // Category Section
  categorySection: {
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  categoryCard: {
    width: "31%",
    aspectRatio: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    position: "relative",
  },

  categoryCardActive: {
    borderColor: "#FF9800",
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },

  categoryIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },

  categoryName: {
    fontSize: 10,
    fontWeight: "600",
    color: "#8D6E63",
    textAlign: "center",
    letterSpacing: 0.2,
    lineHeight: 13,
  },

  categoryNameActive: {
    color: "#4E342E",
    fontWeight: "700",
  },

  categoryCheckmark: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },

  // Loading
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },

  loadingText: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: "600",
    color: "#4E342E",
  },
};

export default CreateScreen;