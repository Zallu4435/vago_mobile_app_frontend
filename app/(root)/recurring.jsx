import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState, useCallback } from "react";
import { API_URL } from "../../constants/api";
import { Ionicons } from "@expo/vector-icons";
import { useSettings } from "../../hooks/useSettings";
import DateTimePicker from "@react-native-community/datetimepicker";
import PageLoader from "../../components/PageLoader";

const CATEGORY_ICONS = {
  "Bills": "receipt",
  "Food & Drinks": "fast-food",
  "Shopping": "cart",
  "Transportation": "car",
  "Entertainment": "film",
  "Income": "cash",
  "Salary": "wallet",
  "Subscription": "repeat",
  "Rent": "home",
  "Utilities": "flash",
};

const FREQUENCY_OPTIONS = [
  { id: "monthly", label: "Monthly", icon: "calendar-outline" },
  { id: "weekly", label: "Weekly", icon: "time-outline" },
  { id: "yearly", label: "Yearly", icon: "calendar" },
];

export default function RecurringPage() {
  const router = useRouter();
  const { user } = useUser();
  const { settings } = useSettings(user?.id);
  const currency = settings?.currency || "₹";

  const [items, setItems] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Bills");
  const [nextDate, setNextDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [frequency, setFrequency] = useState("monthly");
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/recurring/${user.id}`);
      if (res.ok) setItems(await res.json());
    } catch (error) {
      console.error("Error loading recurring items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Refresh data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const add = async () => {
    if (!title.trim()) return Alert.alert("Error", "Please enter a title");
    if (!amount || parseFloat(amount) <= 0) return Alert.alert("Error", "Please enter a valid amount");

    setAdding(true);
    try {
      const body = {
        title,
        amount: parseFloat(amount),
        type,
        category,
        next_date: nextDate.toISOString().slice(0, 10),
        repeat_interval: frequency,
      };

      const res = await fetch(`${API_URL}/recurring/${user.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setTitle("");
        setAmount("");
        setShowAddForm(false);
        await load();
        Alert.alert("Success", "Recurring transaction added");
      } else {
        Alert.alert("Error", "Failed to add recurring transaction");
      }
    } catch (error) {
      console.error("Error adding recurring item:", error);
      Alert.alert("Error", "Failed to add recurring transaction");
    } finally {
      setAdding(false);
    }
  };

  const remove = async (id) => {
    Alert.alert("Delete Recurring", "Are you sure you want to delete this recurring transaction?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await fetch(`${API_URL}/recurring/${id}`, { method: "DELETE" });
          await load();
        },
      },
    ]);
  };

  const materialize = async () => {
    Alert.alert(
      "Generate Transactions",
      "This will create transactions for all recurring items due this month. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Generate",
          onPress: async () => {
            await fetch(`${API_URL}/recurring/materialize/${user.id}`, { method: "POST" });
            Alert.alert("Success", "Generated current month instances");
          },
        },
      ]
    );
  };

  const getDaysUntil = (dateString) => {
    if (!dateString) return 0;
    
    try {
      const target = new Date(dateString);
      const today = new Date();
      
      // Reset time to start of day for accurate day calculation
      today.setHours(0, 0, 0, 0);
      target.setHours(0, 0, 0, 0);
      
      const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
      return isNaN(diff) ? 0 : diff;
    } catch (error) {
      console.error("Error calculating days until:", error);
      return 0;
    }
  };

  const getProgressColor = (days) => {
    if (days < 0) return "#EF4444";
    if (days <= 7) return "#F59E0B";
    if (days <= 14) return "#FFB74D";
    return "#22C55E";
  };

  // Show PageLoader on initial load
  if (loading && items.length === 0) {
    return <PageLoader message="Loading recurring transactions..." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#4E342E" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Recurring</Text>
          <Text style={styles.headerSubtitle}>{items.length} active</Text>
        </View>
        <TouchableOpacity style={styles.generateButton} onPress={materialize}>
          <Ionicons name="flash" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ADD NEW BUTTON */}
        {!showAddForm && (
          <TouchableOpacity
            style={styles.addNewButton}
            onPress={() => setShowAddForm(true)}
            activeOpacity={0.7}
          >
            <View style={styles.addIconContainer}>
              <Ionicons name="add-circle" size={32} color="#FF9800" />
            </View>
            <View style={styles.addTextContainer}>
              <Text style={styles.addTitle}>Add Recurring Transaction</Text>
              <Text style={styles.addSubtitle}>Set up automatic income or expenses</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#A1887F" />
          </TouchableOpacity>
        )}

        {/* ADD FORM */}
        {showAddForm && (
          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>New Recurring Transaction</Text>
              <TouchableOpacity onPress={() => setShowAddForm(false)}>
                <Ionicons name="close-circle" size={28} color="#8D6E63" />
              </TouchableOpacity>
            </View>

            {/* TYPE SELECTOR */}
            <View style={styles.typeSection}>
              <TouchableOpacity
                style={[styles.typeCard, type === "expense" && styles.typeCardExpense]}
                onPress={() => setType("expense")}
              >
                <Ionicons
                  name="arrow-down-circle"
                  size={24}
                  color={type === "expense" ? "#FFF" : "#EF4444"}
                />
                <Text style={[styles.typeText, type === "expense" && styles.typeTextActive]}>
                  Expense
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.typeCard, type === "income" && styles.typeCardIncome]}
                onPress={() => setType("income")}
              >
                <Ionicons
                  name="arrow-up-circle"
                  size={24}
                  color={type === "income" ? "#FFF" : "#22C55E"}
                />
                <Text style={[styles.typeText, type === "income" && styles.typeTextActive]}>
                  Income
                </Text>
              </TouchableOpacity>
            </View>

            {/* FORM INPUTS */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Title</Text>
              <TextInput
                placeholder="e.g., Netflix Subscription"
                value={title}
                onChangeText={setTitle}
                style={styles.input}
                placeholderTextColor="#A1887F"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Amount</Text>
              <View style={styles.amountInput}>
                <Text style={styles.currencyPrefix}>{currency}</Text>
                <TextInput
                  placeholder="0.00"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="decimal-pad"
                  style={styles.amountTextInput}
                  placeholderTextColor="#A1887F"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Category</Text>
              <TextInput
                placeholder="e.g., Bills"
                value={category}
                onChangeText={setCategory}
                style={styles.input}
                placeholderTextColor="#A1887F"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Next Payment Date</Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Ionicons name="calendar-outline" size={20} color="#8D6E63" />
                <Text style={styles.dateText}>
                  {nextDate.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#A1887F" style={{ marginLeft: "auto" }} />
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={nextDate}
                  mode="date"
                  display="default"
                  onChange={(e, d) => {
                    setShowDatePicker(Platform.OS === "ios");
                    if (d) setNextDate(d);
                  }}
                />
              )}
            </View>

            {/* ACTION BUTTONS */}
            <View style={styles.formActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowAddForm(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.saveButton, adding && styles.saveButtonDisabled]} 
                onPress={add}
                disabled={adding}
              >
                {adding ? (
                  <Ionicons name="hourglass-outline" size={20} color="#FFF" />
                ) : (
                  <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                )}
                <Text style={styles.saveButtonText}>
                  {adding ? "Adding..." : "Add Recurring"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* RECURRING LIST */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Your Recurring Transactions</Text>

          {items.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="repeat-outline" size={64} color="#D7CCC8" />
              <Text style={styles.emptyTitle}>No Recurring Transactions</Text>
              <Text style={styles.emptySubtitle}>
                Add recurring income or expenses to track them automatically
              </Text>
            </View>
          ) : (
            items.map((item) => {
              const daysUntil = getDaysUntil(item.nextDate || item.next_date);
              const progressColor = getProgressColor(daysUntil);
              const icon = CATEGORY_ICONS[item.category] || "pricetag";

              return (
                <View key={item.id} style={styles.recurringCard}>
                  {/* LEFT SECTION */}
                  <View
                    style={[
                      styles.categoryIconContainer,
                      {
                        backgroundColor:
                          item.type === "income" ? "#DCFCE7" : "#FEE2E2",
                      },
                    ]}
                  >
                    <Ionicons
                      name={icon}
                      size={24}
                      color={item.type === "income" ? "#22C55E" : "#EF4444"}
                    />
                  </View>

                  {/* MIDDLE SECTION */}
                  <View style={styles.recurringContent}>
                    <View style={styles.recurringHeader}>
                      <Text style={styles.recurringTitle}>{item.title}</Text>
                      <Text
                        style={[
                          styles.recurringAmount,
                          {
                            color: item.type === "income" ? "#22C55E" : "#EF4444",
                          },
                        ]}
                      >
                        {item.type === "income" ? "+" : "-"}
                        {currency}
                        {Math.abs(parseFloat(item.amount)).toFixed(2)}
                      </Text>
                    </View>

                    <View style={styles.recurringMeta}>
                      <View style={styles.metaItem}>
                        <Ionicons name="pricetag-outline" size={14} color="#8D6E63" />
                        <Text style={styles.metaText}>{item.category}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        <Ionicons name="calendar-outline" size={14} color="#8D6E63" />
                        <Text style={styles.metaText}>
                          {new Date(item.next_date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </Text>
                      </View>
                    </View>

                    {/* PROGRESS INDICATOR */}
                    <View style={styles.progressContainer}>
                      <View style={styles.progressBar}>
                        <View
                          style={[
                            styles.progressFill,
                            {
                              width: `${Math.max(0, Math.min(100, ((30 - daysUntil) / 30) * 100))}%`,
                              backgroundColor: progressColor,
                            },
                          ]}
                        />
                      </View>
                      <Text style={[styles.daysText, { color: progressColor }]}>
                        {daysUntil < 0
                          ? "Overdue"
                          : daysUntil === 0
                          ? "Today"
                          : daysUntil === 1
                          ? "Tomorrow"
                          : `${daysUntil} days`}
                      </Text>
                    </View>
                  </View>

                  {/* RIGHT SECTION */}
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => remove(item.id)}
                  >
                    <Ionicons name="trash-outline" size={22} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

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

  headerTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.3,
  },

  headerSubtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
    marginTop: 2,
  },

  generateButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#22C55E",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#22C55E",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
  },

  // Add New Button
  addNewButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#FFE0B2",
    borderStyle: "dashed",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  addIconContainer: {
    marginRight: 12,
  },

  addTextContainer: {
    flex: 1,
  },

  addTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 3,
    letterSpacing: 0.2,
  },

  addSubtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
  },

  // Form Card
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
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

  formHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE0B2",
  },

  formTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.3,
  },

  // Type Section
  typeSection: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  typeCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FFFBF5",
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  typeCardExpense: {
    backgroundColor: "#EF4444",
    borderColor: "#EF4444",
  },

  typeCardIncome: {
    backgroundColor: "#22C55E",
    borderColor: "#22C55E",
  },

  typeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8D6E63",
    letterSpacing: 0.2,
  },

  typeTextActive: {
    color: "#FFFFFF",
  },

  // Form Inputs
  inputGroup: {
    marginBottom: 14,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
    marginBottom: 6,
    letterSpacing: 0.2,
  },

  input: {
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
  },

  amountInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },

  currencyPrefix: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FF9800",
    marginRight: 8,
  },

  amountTextInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#4E342E",
  },

  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },

  dateText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
  },

  // Form Actions
  formActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 6,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: "#FFF9F0",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  cancelButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8D6E63",
    letterSpacing: 0.2,
  },

  saveButton: {
    flex: 1,
    backgroundColor: "#FF9800",
    paddingVertical: 12,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  saveButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },

  saveButtonDisabled: {
    opacity: 0.7,
  },

  // List Section
  listSection: {
    marginTop: 6,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  // Recurring Card
  recurringCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  recurringContent: {
    flex: 1,
  },

  recurringHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 6,
  },

  recurringTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    flex: 1,
    marginRight: 10,
    letterSpacing: 0.2,
  },

  recurringAmount: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.2,
  },

  recurringMeta: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 8,
  },

  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  metaText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#8D6E63",
  },

  // Progress
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  progressBar: {
    flex: 1,
    height: 5,
    backgroundColor: "#FFE0B2",
    borderRadius: 4,
    overflow: "hidden",
  },

  progressFill: {
    height: 5,
    borderRadius: 4,
  },

  daysText: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },

  // Empty State
  emptyState: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4E342E",
    marginTop: 12,
    marginBottom: 6,
  },

  emptySubtitle: {
    fontSize: 13,
    color: "#8D6E63",
    textAlign: "center",
    lineHeight: 18,
  },
};

