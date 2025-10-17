import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { API_URL } from "../constants/api";
import { Ionicons } from "@expo/vector-icons";

export const BalanceCard = ({ summary, userId, currencySymbol = "₹" }) => {
  const [monthlyBudget, setMonthlyBudget] = useState(null);
  const [progress, setProgress] = useState(0);
  const [categorySpend, setCategorySpend] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState("");
  const [isLoadingBudget, setIsLoadingBudget] = useState(true);
  const [isLoadingCategorySpend, setIsLoadingCategorySpend] = useState(true);
  const [isSavingBudget, setIsSavingBudget] = useState(false);

  useEffect(() => {
    const loadBudget = async () => {
      if (!userId) return;
      setIsLoadingBudget(true);
      const now = new Date();
      const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      try {
        const res = await fetch(`${API_URL}/budgets/${userId}/${month}`);
        if (!res.ok) return;
        const data = await res.json();
        console.log("Budget data received:", data); // Debug log
        setMonthlyBudget(data);
      } catch (error) {
        console.log("Error loading budget:", error);
      } finally {
        setIsLoadingBudget(false);
      }
    };
    loadBudget();
  }, [userId]);

  useEffect(() => {
    const loadCategorySpend = async () => {
      if (!userId) return;
      setIsLoadingCategorySpend(true);
      const now = new Date();
      const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      try {
        const res = await fetch(`${API_URL}/reports/category/${userId}?month=${month}`);
        const data = (await res.json()) || [];
        setCategorySpend(data);
      } catch (error) {
        console.log("Error loading category spend:", error);
      } finally {
        setIsLoadingCategorySpend(false);
      }
    };
    loadCategorySpend();
  }, [userId]);

  useEffect(() => {
    if (!monthlyBudget || !monthlyBudget.totalLimit) {
      setProgress(0);
      return;
    }
    const expenseAbs = Math.abs(parseFloat(summary.expenses || 0));
    const limit = parseFloat(monthlyBudget.totalLimit || 0);
    if (isNaN(limit) || limit <= 0) {
      setProgress(0);
      return;
    }
    setProgress(Math.min(1, expenseAbs / limit));
  }, [monthlyBudget, summary.expenses]);

  const handleOpenEdit = () => {
    const currentValue = monthlyBudget?.totalLimit;
    setEditValue(currentValue ? String(parseFloat(currentValue) || 0) : "");
    setIsEditing(true);
  };

  const handleSave = async () => {
    const valueNum = parseFloat(editValue);
    if (isNaN(valueNum) || valueNum < 0) {
      setIsEditing(false);
      return;
    }
    
    setIsSavingBudget(true);
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    try {
      const res = await fetch(`${API_URL}/budgets/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ month, total_limit: valueNum }),
      });
      if (res.ok) {
        const saved = await res.json();
        setMonthlyBudget(saved);
      }
    } catch (error) {
      console.log("Error saving budget:", error);
    } finally {
      setIsSavingBudget(false);
      setIsEditing(false);
    }
  };

  const getProgressColor = (ratio) => {
    if (ratio >= 1) return ["#EF4444", "#DC2626"];
    if (ratio >= 0.8) return ["#F59E0B", "#D97706"];
    return ["#FFB74D", "#FF9800"];
  };

  return (
    <View style={styles.container}>
      {/* Main Balance Section with Gradient */}
      <View style={styles.balanceHeaderSection}>
        <View style={styles.balanceTextContainer}>
          <View style={styles.balanceLabelRow}>
            <Ionicons name="wallet-outline" size={20} color="#8D6E63" />
            <Text style={styles.balanceLabel}>Total Balance</Text>
          </View>
          <Text style={styles.balanceAmount}>
            {currencySymbol}{parseFloat(summary.balance).toFixed(2)}
          </Text>
        </View>
      </View>

      {/* Income & Expense Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, { backgroundColor: "#DCFCE7" }]}>
            <Ionicons name="trending-up" size={20} color="#22C55E" />
          </View>
          <View style={styles.statTextContainer}>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={[styles.statAmount, { color: "#22C55E" }]}>
              +{currencySymbol}{parseFloat(summary.income).toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, { backgroundColor: "#FEE2E2" }]}>
            <Ionicons name="trending-down" size={20} color="#EF4444" />
          </View>
          <View style={styles.statTextContainer}>
            <Text style={styles.statLabel}>Expenses</Text>
            <Text style={[styles.statAmount, { color: "#EF4444" }]}>
              -{currencySymbol}{Math.abs(parseFloat(summary.expenses)).toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      {/* Budget Section */}
      {isLoadingBudget ? (
        <View style={styles.budgetSection}>
          <View style={styles.budgetHeader}>
            <View style={styles.budgetTitleRow}>
              <Ionicons name="pie-chart-outline" size={18} color="#FF9800" />
              <Text style={styles.budgetTitle}>Monthly Budget</Text>
            </View>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#FF9800" />
            </View>
          </View>
          <View style={styles.loadingPlaceholder}>
            <Text style={styles.loadingText}>Loading budget data...</Text>
          </View>
        </View>
      ) : monthlyBudget ? (
        <View style={styles.budgetSection}>
          {/* Budget Header */}
          <View style={styles.budgetHeader}>
            <View style={styles.budgetTitleRow}>
              <Ionicons name="pie-chart-outline" size={18} color="#FF9800" />
              <Text style={styles.budgetTitle}>Monthly Budget</Text>
            </View>
            <Text style={styles.budgetAmount}>
              {monthlyBudget?.totalLimit 
                ? `${currencySymbol}${(parseFloat(monthlyBudget.totalLimit) || 0).toFixed(2)}`
                : `${currencySymbol}0.00`
              }
            </Text>
          </View>

          {/* Overall Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${progress * 100}%`,
                    backgroundColor: getProgressColor(progress)[0],
                  },
                ]}
              />
            </View>
            <View style={styles.progressStats}>
              <Text style={styles.progressLabel}>
                {currencySymbol}{Math.abs(parseFloat(summary.expenses)).toFixed(2)} spent
              </Text>
              <Text style={[
                styles.progressPercentage,
                { color: progress >= 0.8 ? "#EF4444" : "#8D6E63" }
              ]}>
                {Math.round(progress * 100)}%
              </Text>
            </View>
          </View>

          {/* Category Budgets */}
          {monthlyBudget?.categoryLimits && Array.isArray(categorySpend) && categorySpend.length > 0 && (
            <View style={styles.categorySection}>
              <Text style={styles.categorySectionTitle}>Category Breakdown</Text>
              {isLoadingCategorySpend ? (
                <View style={styles.categoryLoadingContainer}>
                  <ActivityIndicator size="small" color="#FF9800" />
                  <Text style={styles.categoryLoadingText}>Loading categories...</Text>
                </View>
              ) : (
                Object.entries(monthlyBudget.categoryLimits || {}).map(([name, limit]) => {
                  const spend = categorySpend.find((c) => c.category === name)?.expense || 0;
                  const ratio = Math.min(1, (parseFloat(spend) || 0) / parseFloat(limit || 1));
                  const colors = getProgressColor(ratio);
                  
                  return (
                    <View key={name} style={styles.categoryItem}>
                      <View style={styles.categoryHeader}>
                        <View style={styles.categoryNameRow}>
                          <View style={[styles.categoryDot, { backgroundColor: colors[0] }]} />
                          <Text style={styles.categoryName} numberOfLines={1} ellipsizeMode="tail">
                            {name}
                          </Text>
                        </View>
                        <Text style={styles.categoryAmount}>
                          {currencySymbol}{parseFloat(spend).toFixed(0)} / {currencySymbol}{parseFloat(limit).toFixed(0)}
                        </Text>
                      </View>
                      <View style={styles.categoryProgressBar}>
                        <View
                          style={[
                            styles.categoryProgressFill,
                            {
                              width: `${ratio * 100}%`,
                              backgroundColor: colors[0],
                            },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })
              )}
            </View>
          )}
        </View>
      ) : null}

      {/* Edit Budget Button */}
      <TouchableOpacity onPress={handleOpenEdit} style={styles.editButton}>
        <Ionicons 
          name={monthlyBudget ? "pencil-outline" : "add-circle-outline"} 
          size={18} 
          color="#FFF" 
        />
        <Text style={styles.editButtonText}>
          {monthlyBudget ? "Edit Budget" : "Set Budget"}
        </Text>
      </TouchableOpacity>

      {/* Edit Modal */}
      <Modal visible={isEditing} transparent animationType="fade" onRequestClose={() => setIsEditing(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalIconContainer}>
                <Ionicons name="wallet" size={24} color="#FF9800" />
              </View>
              <Text style={styles.modalTitle}>Set Monthly Budget</Text>
              <Text style={styles.modalSubtitle}>
                Set a spending limit to track your expenses
              </Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Budget Amount</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.currencyPrefix}>{currencySymbol}</Text>
                <TextInput
                  value={editValue}
                  onChangeText={setEditValue}
                  keyboardType="numeric"
                  placeholder="0.00"
                  placeholderTextColor="#A1887F"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity onPress={() => setIsEditing(false)} style={styles.cancelButton}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                onPress={handleSave} 
                style={[styles.saveButton, isSavingBudget && styles.saveButtonDisabled]}
                disabled={isSavingBudget}
              >
                {isSavingBudget ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                )}
                <Text style={styles.saveButtonText}>
                  {isSavingBudget ? "Saving..." : "Save Budget"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = {
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    marginHorizontal: 0,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  // Balance Header
  balanceHeaderSection: {
    marginBottom: 16,
  },

  balanceTextContainer: {
    gap: 6,
  },

  balanceLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  balanceLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
    letterSpacing: 0.3,
  },

  balanceAmount: {
    fontSize: 28,
    fontWeight: "800",
    color: "#4E342E",
    letterSpacing: -0.5,
  },

  // Stats Section
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
  },

  statCard: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  statTextContainer: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },

  statLabel: {
    fontSize: 11,
    fontWeight: "500",
    color: "#8D6E63",
    letterSpacing: 0.2,
  },

  statAmount: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  statDivider: {
    width: 1,
    backgroundColor: "#FFE0B2",
  },

  // Budget Section
  budgetSection: {
    backgroundColor: "#FFFBF5",
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  budgetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  budgetTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  budgetTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.2,
  },

  budgetAmount: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FF9800",
    letterSpacing: 0.2,
  },

  // Progress Bar
  progressContainer: {
    gap: 8,
  },

  progressBar: {
    height: 8,
    backgroundColor: "#FFE0B2",
    borderRadius: 6,
    overflow: "hidden",
  },

  progressFill: {
    height: 8,
    borderRadius: 6,
  },

  progressStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  progressLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
  },

  progressPercentage: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  // Category Section
  categorySection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
  },

  categorySectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#6D4C41",
    marginBottom: 10,
    letterSpacing: 0.3,
  },

  categoryItem: {
    marginBottom: 10,
  },

  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
    gap: 8,
  },

  categoryNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flex: 1,
    minWidth: 0,
  },

  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    flexShrink: 0,
  },

  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
    letterSpacing: 0.2,
    flex: 1,
  },

  categoryAmount: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
    flexShrink: 0,
  },

  categoryProgressBar: {
    height: 5,
    backgroundColor: "#FFE0B2",
    borderRadius: 4,
    overflow: "hidden",
  },

  categoryProgressFill: {
    height: 5,
    borderRadius: 4,
  },

  // Loading Styles
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  loadingPlaceholder: {
    paddingVertical: 16,
    alignItems: "center",
  },

  loadingText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
    marginTop: 6,
  },

  categoryLoadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
  },

  categoryLoadingText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#8D6E63",
  },

  // Edit Button
  editButton: {
    backgroundColor: "#FF9800",
    paddingVertical: 12,
    paddingHorizontal: 16,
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

  editButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalContent: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    maxWidth: 380,
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },

  modalHeader: {
    alignItems: "center",
    marginBottom: 20,
  },

  modalIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 6,
    letterSpacing: 0.3,
  },

  modalSubtitle: {
    fontSize: 13,
    color: "#8D6E63",
    textAlign: "center",
    lineHeight: 18,
  },

  inputContainer: {
    marginBottom: 20,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6D4C41",
    marginBottom: 8,
    letterSpacing: 0.2,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
  },

  currencyPrefix: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FF9800",
    marginRight: 8,
  },

  input: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#4E342E",
  },

  modalActions: {
    flexDirection: "row",
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: "#FFF9F0",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  cancelButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8D6E63",
    letterSpacing: 0.3,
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

  saveButtonDisabled: {
    backgroundColor: "#BDBDBD",
    shadowColor: "#BDBDBD",
    shadowOpacity: 0.2,
  },

  saveButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
};

