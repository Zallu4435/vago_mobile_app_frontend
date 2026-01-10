import { View, Text, TouchableOpacity, Modal, TextInput, ActivityIndicator, Alert } from "react-native";
import { useEffect, useState } from "react";
import { API_URL } from "../constants/api";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../assets/styles/components/balance-card.styles";
import { COLORS } from "../constants/colors";
import { getCurrentMonthISO } from "../lib/utils";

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
      const month = getCurrentMonthISO();
      try {
        const res = await fetch(`${API_URL}/budgets/${userId}/${month}`);
        if (!res.ok) return;
        const data = await res.json();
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
      const month = getCurrentMonthISO();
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
    setProgress(expenseAbs / limit);
  }, [monthlyBudget, summary.expenses]);

  const handleOpenEdit = () => {
    const currentValue = monthlyBudget?.totalLimit;
    setEditValue(currentValue ? String(parseFloat(currentValue) || 0) : "");
    setIsEditing(true);
  };

  const handleSave = async () => {
    const valueNum = parseFloat(editValue);
    if (isNaN(valueNum) || valueNum < 0) {
      Alert.alert("Invalid Amount", "Please enter a valid positive number for the budget.");
      return;
    }

    setIsSavingBudget(true);
    const month = getCurrentMonthISO();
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
    if (ratio >= 1) return [COLORS.error, COLORS.errorDark];
    if (ratio >= 0.8) return [COLORS.warning, COLORS.warningText];
    return [COLORS.warning, COLORS.primary];
  };


  return (
    <View style={styles.container}>
      {/* Main Balance Section with Gradient */}
      <View style={styles.balanceHeaderSection}>
        <View style={styles.balanceTextContainer}>
          <View style={styles.balanceLabelRow}>
            <Ionicons name="wallet-outline" size={20} color={COLORS.textSecondary} />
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
          <View style={[styles.statIconContainer, { backgroundColor: COLORS.successBg }]}>
            <Ionicons name="trending-up" size={20} color={COLORS.success} />
          </View>
          <View style={styles.statTextContainer}>
            <Text style={styles.statLabel}>Income</Text>
            <Text style={[styles.statAmount, { color: COLORS.success }]}>
              +{currencySymbol}{parseFloat(summary.income).toFixed(2)}
            </Text>
          </View>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statCard}>
          <View style={[styles.statIconContainer, { backgroundColor: COLORS.errorBg }]}>
            <Ionicons name="trending-down" size={20} color={COLORS.error} />
          </View>
          <View style={styles.statTextContainer}>
            <Text style={styles.statLabel}>Expenses</Text>
            <Text style={[styles.statAmount, { color: COLORS.error }]}>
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
              <Ionicons name="pie-chart-outline" size={18} color={COLORS.primary} />
              <Text style={styles.budgetTitle}>Monthly Budget</Text>
            </View>
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color={COLORS.primary} />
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
              <Ionicons name="pie-chart-outline" size={18} color={COLORS.primary} />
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
                    width: `${Math.min(1, progress) * 100}%`,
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
                { color: progress >= 0.8 ? COLORS.error : COLORS.textSecondary }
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
                  <ActivityIndicator size="small" color={COLORS.primary} />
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
          color={COLORS.white}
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
                <Ionicons name="wallet" size={24} color={COLORS.primary} />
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
                  placeholderTextColor={COLORS.textMuted}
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
                  <ActivityIndicator size="small" color={COLORS.white} />
                ) : (
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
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



