import { View, Text, TouchableOpacity, ScrollView, Dimensions, Modal, Alert, RefreshControl, Linking, TextInput, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState } from "react";
import { API_URL } from "../../constants/api";
import { Ionicons } from "@expo/vector-icons";
import { useSettings } from "../../hooks/useSettings";
import PageLoader from "../../components/PageLoader";
import { styles } from "@/assets/styles/reports.styles";

import { CATEGORY_CONFIG } from "../../constants/categories";
import { REPORT_PERIOD_OPTIONS } from "../../constants/app";
import {
  formatCurrency,
  formatMonthYear,
  formatShortMonthYear,
  getTodayISO,
  getFirstDayOfMonthISO,
  getLastDayOfMonthISO,
  getLastMonthISO,
  getThreeMonthsAgoISO,
  getYearStartISO,
  toISODate,
  formatRelativePeriod,
  formatCustomDateRange
} from "../../lib/utils";


export default function ReportsPage() {
  const router = useRouter();
  const { user } = useUser();
  const { settings } = useSettings(user?.id);
  const currency = settings?.currency || "₹";
  const [categoryRows, setCategoryRows] = useState([]);
  const [monthlyRows, setMonthlyRows] = useState([]);
  // Applied filters (what's currently being used for data)
  const [appliedPeriod, setAppliedPeriod] = useState("all");
  const [appliedMonth, setAppliedMonth] = useState(null);
  const [appliedCustomStartDate, setAppliedCustomStartDate] = useState("");
  const [appliedCustomEndDate, setAppliedCustomEndDate] = useState("");

  // Current filter selections (what's being configured in modal)
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [customStartDate, setCustomStartDate] = useState("");
  const [customEndDate, setCustomEndDate] = useState("");

  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      // Build query parameters based on applied filters
      const params = new URLSearchParams();

      if (appliedPeriod === "custom" && appliedCustomStartDate && appliedCustomEndDate) {
        params.append("startDate", appliedCustomStartDate);
        params.append("endDate", appliedCustomEndDate);
      } else if (appliedPeriod === "month" && appliedMonth) {
        params.append("month", appliedMonth);
      } else if (appliedPeriod !== "all" && appliedPeriod !== "month") {
        params.append("period", appliedPeriod);
      }

      const categoryUrl = `${API_URL}/reports/category/${user.id}?${params.toString()}`;
      const monthlyUrl = `${API_URL}/reports/monthly/${user.id}?${params.toString()}`;

      const [catRes, monRes] = await Promise.all([
        fetch(categoryUrl),
        fetch(monthlyUrl),
      ]);
      const [cat, mon] = await Promise.all([catRes.json(), monRes.json()]);
      setCategoryRows(cat || []);
      setMonthlyRows(mon || []);
    } catch (error) {
      console.error("Error loading reports:", error);
      Alert.alert("Error", "Failed to load reports data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user?.id, appliedPeriod, appliedMonth, appliedCustomStartDate, appliedCustomEndDate]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const totalExpense = categoryRows.reduce((s, r) => s + parseFloat(r.expense || 0), 0) || 1;
  const totalIncome = monthlyRows.reduce((s, r) => s + parseFloat(r.income || 0), 0);
  const totalMonthlyExpense = monthlyRows.reduce((s, r) => s + parseFloat(r.expense || 0), 0);

  const handleExportData = async () => {
    try {
      let startDate, endDate;

      if (appliedPeriod === "custom" && appliedCustomStartDate && appliedCustomEndDate) {
        startDate = appliedCustomStartDate;
        endDate = appliedCustomEndDate;
      } else if (appliedPeriod === "month" && appliedMonth) {
        const d = new Date(appliedMonth + "-01");
        startDate = getFirstDayOfMonthISO(d);
        endDate = getLastDayOfMonthISO(d);
      } else {
        startDate = getYearStartISO();
        endDate = getTodayISO();
      }

      const url = `${API_URL}/reports/export/${user.id}?startDate=${startDate}&endDate=${endDate}`;
      await Linking.openURL(url);
    } catch (error) {
      console.error("Export error:", error);
      Alert.alert("Error", "Failed to export data");
    }
  };

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    if (period !== "custom") {
      setSelectedMonth(null);
      setCustomStartDate("");
      setCustomEndDate("");
    }
    // Don't close modal here - let user click Apply button
  };

  const handleViewAllCategories = () => {
    setShowAllCategories(!showAllCategories);
  };

  const handleApplyFilters = () => {
    // Apply the current selections to the applied filters
    setAppliedPeriod(selectedPeriod);
    setAppliedMonth(selectedMonth);
    setAppliedCustomStartDate(customStartDate);
    setAppliedCustomEndDate(customEndDate);
    setShowFilterModal(false);
  };

  const handleResetFilters = () => {
    // Reset both current selections and applied filters
    setSelectedPeriod("all");
    setSelectedMonth(null);
    setCustomStartDate("");
    setCustomEndDate("");
    setAppliedPeriod("all");
    setAppliedMonth(null);
    setAppliedCustomStartDate("");
    setAppliedCustomEndDate("");
    setShowFilterModal(false);
  };

  const getPeriodText = () => {
    if (appliedPeriod === "custom") {
      return formatCustomDateRange(appliedCustomStartDate, appliedCustomEndDate);
    } else if (appliedPeriod === "month") {
      return formatMonthYear(appliedMonth);
    }
    return formatRelativePeriod(appliedPeriod);
  };

  const getMonthlyPeriodText = () => formatRelativePeriod(appliedPeriod);

  // Show PageLoader on initial load or when applying filters
  if (loading && (categoryRows.length === 0 && monthlyRows.length === 0 || !refreshing)) {
    return <PageLoader message="Loading reports..." />;
  }


  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Analytics</Text>
          <Text style={styles.headerSubtitle}>Insights & trends</Text>
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilterModal(true)}>
          <Ionicons name="options-outline" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* SUMMARY CARDS */}
        <View style={styles.summarySection}>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIconContainer, { backgroundColor: COLORS.successBg }]}>
              <Ionicons name="trending-up" size={24} color={COLORS.success} />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Total Income</Text>
              <Text style={[styles.summaryAmount, { color: COLORS.success }]}>
                {formatCurrency(totalIncome, currency, true)}
              </Text>
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIconContainer, { backgroundColor: COLORS.errorBg }]}>
              <Ionicons name="trending-down" size={24} color={COLORS.error} />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Total Expenses</Text>
              <Text style={[styles.summaryAmount, { color: COLORS.error }]}>
                {formatCurrency(totalMonthlyExpense, currency, true)}
              </Text>
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIconContainer, { backgroundColor: COLORS.primaryFaint }]}>
              <Ionicons name="wallet" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Net Balance</Text>
              <Text
                style={[
                  styles.summaryAmount,
                  { color: (totalIncome - totalMonthlyExpense) >= 0 ? COLORS.success : COLORS.error },
                ]}
              >
                {formatCurrency(totalIncome - totalMonthlyExpense, currency)}
              </Text>
            </View>
          </View>
        </View>

        {/* CATEGORY BREAKDOWN */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="pie-chart" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Category Breakdown</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} onPress={handleViewAllCategories}>
              <Text style={styles.viewAllText}>
                {showAllCategories ? "Show Less" : "View All"}
              </Text>
              <Ionicons
                name={showAllCategories ? "chevron-up" : "chevron-forward"}
                size={16}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            {categoryRows.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="pie-chart-outline" size={48} color={COLORS.textMuted} />
                <Text style={styles.emptyText}>No expense data available</Text>
              </View>
            ) : (
              <>
                {/* Category List */}
                {categoryRows.slice(0, showAllCategories ? categoryRows.length : 5).map((row) => {
                  const ratio = Math.min(1, parseFloat(row.expense || 0) / totalExpense || 0);
                  const percentage = (ratio * 100).toFixed(1);
                  const color = CATEGORY_CONFIG[row.category]?.color || CATEGORY_CONFIG.Other.color;
                  const icon = CATEGORY_CONFIG[row.category]?.icon || CATEGORY_CONFIG.Other.icon;

                  return (
                    <View key={row.category} style={styles.categoryItem}>
                      <View style={styles.categoryHeader}>
                        <View style={styles.categoryLeft}>
                          <View style={[styles.categoryIconContainer, { backgroundColor: `${color}15` }]}>
                            <Ionicons name={icon} size={20} color={color} />
                          </View>
                          <View style={styles.categoryInfo}>
                            <Text style={styles.categoryName}>{row.category}</Text>
                            <Text style={styles.categoryPercentage}>{percentage}% of total</Text>
                          </View>
                        </View>
                        <Text style={styles.categoryAmount}>
                          {formatCurrency(row.expense, currency).split(".")[0]}
                        </Text>
                      </View>

                      {/* Progress Bar */}
                      <View style={styles.progressBarContainer}>
                        <View
                          style={[
                            styles.progressBarFill,
                            {
                              width: `${ratio * 100}%`,
                              backgroundColor: color,
                            },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}

                {categoryRows.length > 5 && !showAllCategories && (
                  <TouchableOpacity style={styles.showMoreButton} onPress={handleViewAllCategories}>
                    <Text style={styles.showMoreText}>Show {categoryRows.length - 5} more categories</Text>
                    <Ionicons name="chevron-down" size={18} color={COLORS.primary} />
                  </TouchableOpacity>
                )}
              </>
            )}
          </View>
        </View>

        {/* MONTHLY TRENDS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="bar-chart" size={20} color={COLORS.primary} />
              <Text style={styles.sectionTitle}>Monthly Trends</Text>
            </View>
            <TouchableOpacity style={styles.periodSelector} onPress={() => setShowFilterModal(true)}>
              <Text style={styles.periodText}>{getMonthlyPeriodText()}</Text>
              <Ionicons name="chevron-down" size={16} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            {monthlyRows.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="bar-chart-outline" size={48} color={COLORS.textMuted} />
                <Text style={styles.emptyText}>No monthly data available</Text>
              </View>
            ) : (
              <>
                {/* Legend */}
                <View style={styles.legend}>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: COLORS.success }]} />
                    <Text style={styles.legendText}>Income</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: COLORS.error }]} />
                    <Text style={styles.legendText}>Expense</Text>
                  </View>
                </View>

                {/* Monthly Bars */}
                {monthlyRows.slice().reverse().slice(0, 6).map((row) => {
                  const income = parseFloat(row.income || 0);
                  const expense = parseFloat(row.expense || 0);
                  const maxVal = Math.max(1, income, expense, 1000);

                  return (
                    <View key={row.month} style={styles.monthItem}>
                      <View style={styles.monthHeader}>
                        <Text style={styles.monthName}>
                          {formatShortMonthYear(row.month)}
                        </Text>
                        <View style={styles.monthValues}>
                          <Text style={[styles.monthValue, { color: COLORS.success }]}>
                            {formatCurrency(income, currency).split(".")[0]}
                          </Text>
                          <Text style={styles.monthSeparator}>•</Text>
                          <Text style={[styles.monthValue, { color: COLORS.error }]}>
                            {formatCurrency(expense, currency).split(".")[0]}
                          </Text>
                        </View>
                      </View>

                      {/* Dual Bar Chart */}
                      <View style={styles.barContainer}>
                        <View style={styles.barRow}>
                          <View
                            style={[
                              styles.bar,
                              {
                                width: `${(income / maxVal) * 100}%`,
                                backgroundColor: COLORS.success,
                              },
                            ]}
                          />
                        </View>
                        <View style={styles.barRow}>
                          <View
                            style={[
                              styles.bar,
                              {
                                width: `${(expense / maxVal) * 100}%`,
                                backgroundColor: COLORS.error,
                              },
                            ]}
                          />
                        </View>
                      </View>
                    </View>
                  );
                })}
              </>
            )}
          </View>
        </View>

        {/* INSIGHTS CARD */}
        <View style={styles.insightsCard}>
          <View style={styles.insightIconContainer}>
            <Ionicons name="bulb" size={28} color={COLORS.warning} />
          </View>
          <View style={styles.insightContent}>
            <Text style={styles.insightTitle}>Spending Insight</Text>
            <Text style={styles.insightText}>
              {categoryRows.length > 0
                ? `Your highest spending is on ${categoryRows[0]?.category} (${formatCurrency(categoryRows[0]?.expense || 0, currency).split(".")[0]})`
                : "Track expenses to see spending insights"}
            </Text>
          </View>
        </View>

        {/* EXPORT BUTTON */}
        <TouchableOpacity
          style={[styles.exportButton, loading && styles.exportButtonDisabled]}
          onPress={handleExportData}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Ionicons name="download-outline" size={20} color="#FFFFFF" />
          )}
          <Text style={styles.exportButtonText}>
            {loading ? "Exporting..." : `Export Data (${getPeriodText()})`}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* FILTER MODAL */}
      <Modal
        visible={showFilterModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowFilterModal(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setShowFilterModal(false)}
          />
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter Reports</Text>
              <TouchableOpacity onPress={() => setShowFilterModal(false)}>
                <Ionicons name="close" size={28} color={COLORS.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {/* Period Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Time Period</Text>
                <View style={styles.filterOptions}>
                  {REPORT_PERIOD_OPTIONS.map((option) => (
                    <TouchableOpacity
                      key={option.key}
                      style={[
                        styles.filterOption,
                        selectedPeriod === option.key && styles.filterOptionActive
                      ]}
                      onPress={() => handlePeriodChange(option.key)}
                    >
                      <Ionicons
                        name={option.icon}
                        size={20}
                        color={selectedPeriod === option.key ? COLORS.white : COLORS.textSecondary}
                      />
                      <Text style={[
                        styles.filterOptionText,
                        selectedPeriod === option.key && styles.filterOptionTextActive
                      ]}>
                        {option.label}
                      </Text>
                      {selectedPeriod === option.key && (
                        <Ionicons name="checkmark" size={20} color="#FFF" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Custom Date Range */}
              {selectedPeriod === "custom" && (
                <View style={styles.filterSection}>
                  <Text style={styles.filterLabel}>Custom Date Range</Text>
                  <View style={styles.dateRangeContainer}>
                    <View style={styles.dateInputContainer}>
                      <Text style={styles.dateInputLabel}>Start Date</Text>
                      <TextInput
                        style={styles.dateInput}
                        value={customStartDate}
                        onChangeText={setCustomStartDate}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor={COLORS.textMuted}
                      />
                    </View>
                    <View style={styles.dateInputContainer}>
                      <Text style={styles.dateInputLabel}>End Date</Text>
                      <TextInput
                        style={styles.dateInput}
                        value={customEndDate}
                        onChangeText={setCustomEndDate}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor={COLORS.textMuted}
                      />
                    </View>
                  </View>
                  <View style={styles.quickDateButtons}>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        setCustomStartDate(getFirstDayOfMonthISO());
                        setCustomEndDate(getTodayISO());
                      }}
                    >
                      <Text style={styles.quickDateButtonText}>This Month</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        setCustomStartDate(getLastMonthISO());
                        setCustomEndDate(getLastDayOfMonthISO(new Date(getLastMonthISO())));
                      }}
                    >
                      <Text style={styles.quickDateButtonText}>Last Month</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        setCustomStartDate(getThreeMonthsAgoISO());
                        setCustomEndDate(getTodayISO());
                      }}
                    >
                      <Text style={styles.quickDateButtonText}>Last 3 Months</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* Month Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Specific Month</Text>
                <View style={styles.monthGrid}>
                  {monthlyRows.slice(-12).reverse().map((row) => {
                    const monthName = formatShortMonthYear(row.month);
                    const isSelected = selectedMonth === row.month;

                    return (
                      <TouchableOpacity
                        key={row.month}
                        style={[
                          styles.monthOption,
                          isSelected && styles.monthOptionActive
                        ]}
                        onPress={() => {
                          setSelectedMonth(isSelected ? null : row.month);
                          setSelectedPeriod("month");
                        }}
                      >
                        <Text style={[
                          styles.monthOptionText,
                          isSelected && styles.monthOptionTextActive
                        ]}>
                          {monthName}
                        </Text>
                        {isSelected && (
                          <Ionicons name="checkmark" size={16} color="#FFF" />
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </ScrollView>

            {/* Modal Actions */}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.clearButton}
                onPress={handleResetFilters}
              >
                <Ionicons name="refresh-outline" size={20} color={COLORS.textSecondary} />
                <Text style={styles.clearButtonText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApplyFilters}
              >
                <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}



