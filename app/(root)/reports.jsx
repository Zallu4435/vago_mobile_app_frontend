import { View, Text, TouchableOpacity, ScrollView, Dimensions, Modal, Alert, RefreshControl, Linking, TextInput, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState } from "react";
import { API_URL } from "../../constants/api";
import { Ionicons } from "@expo/vector-icons";
import { useSettings } from "../../hooks/useSettings";
import PageLoader from "../../components/PageLoader";

const CATEGORY_COLORS = {
  "Food & Drinks": "#F59E0B",
  "Shopping": "#EC4899",
  "Transportation": "#3B82F6",
  "Entertainment": "#8B5CF6",
  "Bills": "#EF4444",
  "Income": "#22C55E",
  "Salary": "#10B981",
  "Utilities": "#06B6D4",
  "Rent": "#FF9800",
  "default": "#8D6E63",
};

const CATEGORY_ICONS = {
  "Food & Drinks": "fast-food",
  "Shopping": "cart",
  "Transportation": "car",
  "Entertainment": "film",
  "Bills": "receipt",
  "Income": "cash",
  "Salary": "wallet",
  "Utilities": "flash",
  "Rent": "home",
};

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

  const getCategoryColor = (category) => {
    return CATEGORY_COLORS[category] || CATEGORY_COLORS.default;
  };

  const getCategoryIcon = (category) => {
    return CATEGORY_ICONS[category] || "pricetag-outline";
  };

  const handleExportData = async () => {
    try {
      let startDate, endDate;
      
      if (appliedPeriod === "custom" && appliedCustomStartDate && appliedCustomEndDate) {
        startDate = appliedCustomStartDate;
        endDate = appliedCustomEndDate;
      } else if (appliedPeriod === "month" && appliedMonth) {
        startDate = `${appliedMonth}-01`;
        endDate = `${appliedMonth}-31`;
      } else {
        const now = new Date();
        startDate = new Date(now.getFullYear(), 0, 1).toISOString().slice(0, 10);
        endDate = now.toISOString().slice(0, 10);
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
    if (period === "all") {
      setSelectedMonth(null);
      setCustomStartDate("");
      setCustomEndDate("");
    } else if (period === "custom") {
      setSelectedMonth(null);
      // Don't clear custom dates, let user set them
    } else {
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
    if (appliedPeriod === "custom" && appliedCustomStartDate && appliedCustomEndDate) {
      const startDate = new Date(appliedCustomStartDate);
      const endDate = new Date(appliedCustomEndDate);
      return `${startDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${endDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
    } else if (appliedPeriod === "month" && appliedMonth) {
      return new Date(appliedMonth + "-01").toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
    } else if (appliedPeriod !== "all" && appliedPeriod !== "month") {
      return getMonthlyPeriodText();
    }
    return "All Time";
  };

  const getMonthlyPeriodText = () => {
    switch (appliedPeriod) {
      case "3months": return "Last 3 months";
      case "6months": return "Last 6 months";
      case "year": return "Last year";
      case "currentMonth": return "Current month";
      case "lastMonth": return "Last month";
      default: return "All time";
    }
  };

  const formatDateForInput = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().slice(0, 10);
  };

  const getTodayDate = () => {
    return new Date().toISOString().slice(0, 10);
  };

  const getFirstDayOfMonth = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
  };

  // Show PageLoader on initial load or when applying filters
  if (loading && (categoryRows.length === 0 && monthlyRows.length === 0 || !refreshing)) {
    return <PageLoader message="Loading reports..." />;
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#4E342E" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Analytics</Text>
          <Text style={styles.headerSubtitle}>Insights & trends</Text>
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilterModal(true)}>
          <Ionicons name="options-outline" size={24} color="#FF9800" />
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
            <View style={[styles.summaryIconContainer, { backgroundColor: "#DCFCE7" }]}>
              <Ionicons name="trending-up" size={24} color="#22C55E" />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Total Income</Text>
              <Text style={[styles.summaryAmount, { color: "#22C55E" }]}>
                +{currency}{totalIncome.toFixed(2)}
              </Text>
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIconContainer, { backgroundColor: "#FEE2E2" }]}>
              <Ionicons name="trending-down" size={24} color="#EF4444" />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Total Expenses</Text>
              <Text style={[styles.summaryAmount, { color: "#EF4444" }]}>
                -{currency}{totalMonthlyExpense.toFixed(2)}
              </Text>
            </View>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIconContainer, { backgroundColor: "#FFF3E0" }]}>
              <Ionicons name="wallet" size={24} color="#FF9800" />
            </View>
            <View style={styles.summaryContent}>
              <Text style={styles.summaryLabel}>Net Balance</Text>
              <Text
                style={[
                  styles.summaryAmount,
                  { color: totalIncome - totalMonthlyExpense >= 0 ? "#22C55E" : "#EF4444" },
                ]}
              >
                {currency}{(totalIncome - totalMonthlyExpense).toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        {/* CATEGORY BREAKDOWN */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="pie-chart" size={20} color="#FF9800" />
              <Text style={styles.sectionTitle}>Category Breakdown</Text>
            </View>
            <TouchableOpacity style={styles.viewAllButton} onPress={handleViewAllCategories}>
              <Text style={styles.viewAllText}>
                {showAllCategories ? "Show Less" : "View All"}
              </Text>
              <Ionicons 
                name={showAllCategories ? "chevron-up" : "chevron-forward"} 
                size={16} 
                color="#FF9800" 
              />
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            {categoryRows.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="pie-chart-outline" size={48} color="#D7CCC8" />
                <Text style={styles.emptyText}>No expense data available</Text>
              </View>
            ) : (
              <>
                {/* Category List */}
                {categoryRows.slice(0, showAllCategories ? categoryRows.length : 5).map((row) => {
                  const ratio = Math.min(1, parseFloat(row.expense || 0) / totalExpense || 0);
                  const percentage = (ratio * 100).toFixed(1);
                  const color = getCategoryColor(row.category);
                  const icon = getCategoryIcon(row.category);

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
                          {currency}{parseFloat(row.expense).toFixed(0)}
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
                    <Ionicons name="chevron-down" size={18} color="#FF9800" />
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
              <Ionicons name="bar-chart" size={20} color="#FF9800" />
              <Text style={styles.sectionTitle}>Monthly Trends</Text>
            </View>
            <TouchableOpacity style={styles.periodSelector} onPress={() => setShowFilterModal(true)}>
              <Text style={styles.periodText}>{getMonthlyPeriodText()}</Text>
              <Ionicons name="chevron-down" size={16} color="#8D6E63" />
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            {monthlyRows.length === 0 ? (
              <View style={styles.emptyState}>
                <Ionicons name="bar-chart-outline" size={48} color="#D7CCC8" />
                <Text style={styles.emptyText}>No monthly data available</Text>
              </View>
            ) : (
              <>
                {/* Legend */}
                <View style={styles.legend}>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: "#22C55E" }]} />
                    <Text style={styles.legendText}>Income</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: "#EF4444" }]} />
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
                          {new Date(row.month + "-01").toLocaleDateString("en-US", {
                            month: "short",
                            year: "2-digit",
                          })}
                        </Text>
                        <View style={styles.monthValues}>
                          <Text style={[styles.monthValue, { color: "#22C55E" }]}>
                            {currency}{income.toFixed(0)}
                          </Text>
                          <Text style={styles.monthSeparator}>•</Text>
                          <Text style={[styles.monthValue, { color: "#EF4444" }]}>
                            {currency}{expense.toFixed(0)}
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
                                backgroundColor: "#22C55E",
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
                                backgroundColor: "#EF4444",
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
            <Ionicons name="bulb" size={28} color="#F59E0B" />
          </View>
          <View style={styles.insightContent}>
            <Text style={styles.insightTitle}>Spending Insight</Text>
            <Text style={styles.insightText}>
              {categoryRows.length > 0
                ? `Your highest spending is on ${categoryRows[0]?.category} (${currency}${parseFloat(categoryRows[0]?.expense || 0).toFixed(0)})`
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
                <Ionicons name="close" size={28} color="#4E342E" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {/* Period Filter */}
              <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Time Period</Text>
                <View style={styles.filterOptions}>
                  {[
                    { key: "all", label: "All Time", icon: "calendar-outline" },
                    { key: "currentMonth", label: "Current Month", icon: "calendar" },
                    { key: "lastMonth", label: "Last Month", icon: "calendar" },
                    { key: "3months", label: "Last 3 Months", icon: "calendar" },
                    { key: "6months", label: "Last 6 Months", icon: "calendar" },
                    { key: "year", label: "Last Year", icon: "calendar" },
                    { key: "custom", label: "Custom Range", icon: "calendar-range" },
                  ].map((option) => (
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
                        color={selectedPeriod === option.key ? "#FFF" : "#8D6E63"}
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
                        placeholderTextColor="#A1887F"
                      />
                    </View>
                    <View style={styles.dateInputContainer}>
                      <Text style={styles.dateInputLabel}>End Date</Text>
                      <TextInput
                        style={styles.dateInput}
                        value={customEndDate}
                        onChangeText={setCustomEndDate}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor="#A1887F"
                      />
                    </View>
                  </View>
                  <View style={styles.quickDateButtons}>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        setCustomStartDate(getFirstDayOfMonth());
                        setCustomEndDate(getTodayDate());
                      }}
                    >
                      <Text style={styles.quickDateButtonText}>This Month</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        const now = new Date();
                        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                        const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
                        setCustomStartDate(lastMonth.toISOString().slice(0, 10));
                        setCustomEndDate(lastMonthEnd.toISOString().slice(0, 10));
                      }}
                    >
                      <Text style={styles.quickDateButtonText}>Last Month</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.quickDateButton}
                      onPress={() => {
                        const now = new Date();
                        const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);
                        setCustomStartDate(threeMonthsAgo.toISOString().slice(0, 10));
                        setCustomEndDate(getTodayDate());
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
                    const monthDate = new Date(row.month + "-01");
                    const monthName = monthDate.toLocaleDateString("en-US", {
                      month: "short",
                      year: "2-digit",
                    });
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
                <Ionicons name="refresh-outline" size={20} color="#8D6E63" />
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

  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
  },

  // Summary Section
  summarySection: {
    gap: 10,
    marginBottom: 20,
  },

  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  summaryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  summaryContent: {
    flex: 1,
  },

  summaryLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
    marginBottom: 3,
    letterSpacing: 0.2,
  },

  summaryAmount: {
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.3,
  },

  // Section
  section: {
    marginBottom: 20,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.3,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  viewAllText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF9800",
  },

  periodSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFF9F0",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  periodText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
  },

  // Card
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  // Category Item
  categoryItem: {
    marginBottom: 16,
  },

  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  categoryLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 10,
  },

  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  categoryInfo: {
    flex: 1,
  },

  categoryName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 2,
    letterSpacing: 0.2,
  },

  categoryPercentage: {
    fontSize: 11,
    fontWeight: "500",
    color: "#8D6E63",
  },

  categoryAmount: {
    fontSize: 14,
    fontWeight: "800",
    color: "#4E342E",
    letterSpacing: 0.2,
  },

  progressBarContainer: {
    height: 6,
    backgroundColor: "#FFF9F0",
    borderRadius: 4,
    overflow: "hidden",
  },

  progressBarFill: {
    height: 6,
    borderRadius: 4,
  },

  showMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 10,
    marginTop: 6,
  },

  showMoreText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FF9800",
  },

  // Legend
  legend: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE0B2",
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  legendText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
  },

  // Month Item
  monthItem: {
    marginBottom: 16,
  },

  monthHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  monthName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.2,
  },

  monthValues: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  monthValue: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  monthSeparator: {
    fontSize: 12,
    color: "#D7CCC8",
  },

  barContainer: {
    gap: 5,
  },

  barRow: {
    height: 8,
    backgroundColor: "#FFF9F0",
    borderRadius: 5,
    overflow: "hidden",
  },

  bar: {
    height: 8,
    borderRadius: 5,
  },

  // Insights Card
  insightsCard: {
    flexDirection: "row",
    backgroundColor: "#FFFBEB",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FEF3C7",
    marginBottom: 16,
  },

  insightIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#FEF3C7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  insightContent: {
    flex: 1,
  },

  insightTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#78350F",
    marginBottom: 5,
    letterSpacing: 0.2,
  },

  insightText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#92400E",
    lineHeight: 16,
  },

  // Empty State
  emptyState: {
    alignItems: "center",
    paddingVertical: 32,
  },

  emptyText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#A1887F",
    marginTop: 10,
  },

  // Export Button
  exportButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FF9800",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginTop: 16,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  exportButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },

  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },

  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE0B2",
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4E342E",
  },

  modalScroll: {
    maxHeight: 500,
  },

  filterSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE0B2",
  },

  filterLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#8D6E63",
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  filterOptions: {
    gap: 8,
  },

  filterOption: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  filterOptionActive: {
    backgroundColor: "#FF9800",
    borderColor: "#FF9800",
  },

  filterOptionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: "#4E342E",
  },

  filterOptionTextActive: {
    color: "#FFFFFF",
  },

  monthGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  monthOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    minWidth: 80,
    alignItems: "center",
  },

  monthOptionActive: {
    backgroundColor: "#FF9800",
    borderColor: "#FF9800",
  },

  monthOptionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4E342E",
  },

  monthOptionTextActive: {
    color: "#FFFFFF",
  },

  modalActions: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
  },

  clearButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: "#FFF9F0",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  clearButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8D6E63",
  },

  applyButton: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: "#FF9800",
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  applyButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  // Custom Date Range Styles
  dateRangeContainer: {
    gap: 12,
    marginBottom: 16,
  },

  dateInputContainer: {
    gap: 6,
  },

  dateInputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
  },

  dateInput: {
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
  },

  quickDateButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  quickDateButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#FFF3E0",
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  quickDateButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF9800",
  },

  // Loading Styles
  exportButtonDisabled: {
    opacity: 0.6,
  },
};

