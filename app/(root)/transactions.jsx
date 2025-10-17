import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    TextInput,
    Alert,
    RefreshControl,
    ScrollView,
    Modal,
    ActivityIndicator,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useEffect, useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useTransactions } from "../../hooks/useTransactions";
import { useSettings } from "../../hooks/useSettings";
import { TransactionCard } from "../../components/TransactionCard";
import NoTransactionsFound from "../../components/NoTransactionsFound";

// Debounce hook
const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};

// Helper functions for date ranges
const getDateRangeStart = (range) => {
    const now = new Date();
    switch (range) {
        case "week":
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            return weekAgo.toISOString().slice(0, 10);
        case "month":
            return new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
        case "year":
            return new Date(now.getFullYear(), 0, 1).toISOString().slice(0, 10);
        case "all":
        default:
            return null;
    }
};

const getDateRangeEnd = (range) => {
    const now = new Date();
    switch (range) {
        case "week":
        case "month":
        case "year":
            return now.toISOString().slice(0, 10);
        case "all":
        default:
            return null;
    }
};

export default function TransactionsPage() {
    const router = useRouter();
    const { user } = useUser();
    const { settings } = useSettings(user?.id);

    // Filter states (for UI selection)
    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [dateRange, setDateRange] = useState("month");
    const [sort, setSort] = useState("latest");
    
    // Applied filter states (for actual API calls)
    const [appliedSearchQuery, setAppliedSearchQuery] = useState("");
    const [appliedTypeFilter, setAppliedTypeFilter] = useState("");
    const [appliedStatusFilter, setAppliedStatusFilter] = useState("");
    const [appliedDateRange, setAppliedDateRange] = useState("month");
    const [appliedSort, setAppliedSort] = useState("latest");
    
    const [pagination, setPagination] = useState({ page: 1, limit: 20 });
    const [refreshing, setRefreshing] = useState(false);
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [isApplyingFilters, setIsApplyingFilters] = useState(false);

    // Debounced search query (500ms delay)
    const debouncedSearchQuery = useDebounce(searchQuery, 500);
    
    // Make search bar live-update appliedSearchQuery, reset to first page
    useEffect(() => {
      setAppliedSearchQuery(debouncedSearchQuery);
      setPagination({ page: 1, limit: 20 });
    }, [debouncedSearchQuery]);

    const {
        transactions,
        isLoading,
        loadData,
        deleteTransaction,
        updateTransaction,
        loadMore,
        hasMore,
        totalCount
    } = useTransactions(
        user.id,
        {
            status: appliedStatusFilter || undefined,
            type: appliedTypeFilter || undefined,
            sort: appliedSort,
            startDate: getDateRangeStart(appliedDateRange),
            endDate: getDateRangeEnd(appliedDateRange),
            search: appliedSearchQuery || undefined
        },
        pagination
    );

    const onRefresh = async () => {
        setRefreshing(true);
        setPagination({ page: 1, limit: 20 });
        await loadData();
        setRefreshing(false);
    };

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Refresh data when screen comes into focus
    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [loadData])
    );

    const handleDelete = (id) => {
        Alert.alert("Delete Transaction", "Are you sure you want to delete this transaction?", [
            { text: "Cancel", style: "cancel" },
            { text: "Delete", style: "destructive", onPress: () => deleteTransaction(id) },
        ]);
    };

    const handleMarkCompleted = (item) => updateTransaction(item.id, { status: "completed" });
    const handleCancel = (item) => updateTransaction(item.id, { status: "cancelled" });

    const openFilterModal = () => {
        // Initialize modal with current applied filter values
        setSearchQuery(appliedSearchQuery);
        setTypeFilter(appliedTypeFilter);
        setStatusFilter(appliedStatusFilter);
        setDateRange(appliedDateRange);
        setSort(appliedSort);
        setShowFilterModal(true);
    };

    const clearFilters = () => {
        setSearchQuery("");
        setTypeFilter("");
        setStatusFilter("");
        setDateRange("month");
        setSort("latest");
        setPagination({ page: 1, limit: 20 });
        
        // Also clear applied filters
        setAppliedSearchQuery("");
        setAppliedTypeFilter("");
        setAppliedStatusFilter("");
        setAppliedDateRange("month");
        setAppliedSort("latest");
    };

    const applyFilters = async () => {
        setIsApplyingFilters(true);
        setShowFilterModal(false);
        setPagination({ page: 1, limit: 20 });
        
        // Apply the current filter selections to the applied filters
        setAppliedSearchQuery(searchQuery);
        setAppliedTypeFilter(typeFilter);
        setAppliedStatusFilter(statusFilter);
        setAppliedDateRange(dateRange);
        setAppliedSort(sort);
        
        try {
            await loadData();
        } catch (error) {
            console.error("Error applying filters:", error);
        } finally {
            setIsApplyingFilters(false);
        }
    };

    // Count active filters
    const activeFiltersCount = [
        appliedTypeFilter !== "",
        appliedStatusFilter !== "",
        appliedDateRange !== "month",
        appliedSort !== "latest",
        appliedSearchQuery !== ""
    ].filter(Boolean).length;

    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#4E342E" />
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>Transactions</Text>
                    {totalCount > 0 && (
                        <Text style={styles.headerSubtitle}>{totalCount} total</Text>
                    )}
                </View>
                <TouchableOpacity
                    style={styles.filterHeaderButton}
                    onPress={openFilterModal}
                >
                    <Ionicons name="options-outline" size={24} color="#FF9800" />
                    {activeFiltersCount > 0 && (
                        <View style={styles.filterBadge}>
                            <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            {/* SEARCH BAR */}
            <View style={styles.searchContainer}>
                <View style={styles.searchInputContainer}>
                    <Ionicons name="search-outline" size={20} color="#8D6E63" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search transactions..."
                        placeholderTextColor="#A1887F"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery("")}>
                            <Ionicons name="close-circle" size={20} color="#A1887F" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* ACTIVE FILTERS DISPLAY */}
            {activeFiltersCount > 0 && (
                <View style={styles.activeFiltersContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.activeFiltersContent}
                    >
                        {appliedTypeFilter && (
                            <View style={styles.activeFilterChip}>
                                <Text style={styles.activeFilterText}>
                                    {appliedTypeFilter === "expense" ? "Expense" : "Income"}
                                </Text>
                                <TouchableOpacity onPress={() => {
                                    setAppliedTypeFilter("");
                                    setTypeFilter("");
                                }}>
                                    <Ionicons name="close" size={16} color="#FF9800" />
                                </TouchableOpacity>
                            </View>
                        )}
                        {appliedStatusFilter && (
                            <View style={styles.activeFilterChip}>
                                <Text style={styles.activeFilterText}>
                                    {appliedStatusFilter.charAt(0).toUpperCase() + appliedStatusFilter.slice(1)}
                                </Text>
                                <TouchableOpacity onPress={() => {
                                    setAppliedStatusFilter("");
                                    setStatusFilter("");
                                }}>
                                    <Ionicons name="close" size={16} color="#FF9800" />
                                </TouchableOpacity>
                            </View>
                        )}
                        {appliedDateRange !== "month" && (
                            <View style={styles.activeFilterChip}>
                                <Text style={styles.activeFilterText}>
                                    {appliedDateRange === "all" ? "All Time" : appliedDateRange.charAt(0).toUpperCase() + appliedDateRange.slice(1)}
                                </Text>
                                <TouchableOpacity onPress={() => {
                                    setAppliedDateRange("month");
                                    setDateRange("month");
                                }}>
                                    <Ionicons name="close" size={16} color="#FF9800" />
                                </TouchableOpacity>
                            </View>
                        )}
                        {appliedSort !== "latest" && (
                            <View style={styles.activeFilterChip}>
                                <Text style={styles.activeFilterText}>
                                    {appliedSort === "amount_desc" ? "High → Low" :
                                        appliedSort === "amount_asc" ? "Low → High" :
                                            appliedSort === "date_desc" ? "Newest" : "Oldest"}
                                </Text>
                                <TouchableOpacity onPress={() => {
                                    setAppliedSort("latest");
                                    setSort("latest");
                                }}>
                                    <Ionicons name="close" size={16} color="#FF9800" />
                                </TouchableOpacity>
                            </View>
                        )}
                        <TouchableOpacity
                            style={styles.clearAllButton}
                            onPress={clearFilters}
                        >
                            <Text style={styles.clearAllText}>Clear All</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            )}

            {/* TRANSACTION COUNT */}
            {totalCount > 0 && (
                <View style={styles.countContainer}>
                    <Text style={styles.countText}>
                        Showing {transactions.length} of {totalCount}
                    </Text>
                </View>
            )}

            {/* TRANSACTIONS LIST */}
            {isLoading && transactions.length === 0 ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#FF9800" />
                    <Text style={styles.loadingText}>Loading transactions...</Text>
                </View>
            ) : (
                <FlatList
                    data={transactions}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <TransactionCard
                            item={item}
                            onDelete={handleDelete}
                            onComplete={() => handleMarkCompleted(item)}
                            onCancel={() => handleCancel(item)}
                            currencySymbol={settings?.currency || "₹"}
                            showActions={true}
                        />
                    )}
                    ListEmptyComponent={<NoTransactionsFound />}
                    showsVerticalScrollIndicator={false}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                    contentContainerStyle={styles.listContent}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.1}
                    ListFooterComponent={
                        hasMore && transactions.length > 0 ? (
                            <View style={styles.loadMoreContainer}>
                                <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore}>
                                    <Ionicons name="chevron-down" size={20} color="#FF9800" />
                                    <Text style={styles.loadMoreText}>Load More</Text>
                                </TouchableOpacity>
                            </View>
                        ) : null
                    }
                />
            )}

            {/* FLOATING FILTER BUTTON */}
            <TouchableOpacity
                style={styles.floatingFilterButton}
                onPress={openFilterModal}
            >
                <Ionicons name="options" size={24} color="#FFF" />
                {activeFiltersCount > 0 && (
                    <View style={styles.floatingFilterBadge}>
                        <Text style={styles.floatingFilterBadgeText}>{activeFiltersCount}</Text>
                    </View>
                )}
            </TouchableOpacity>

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
                            <Text style={styles.modalTitle}>Filter & Sort</Text>
                            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
                                <Ionicons name="close" size={28} color="#4E342E" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView
                            style={styles.modalScroll}
                            showsVerticalScrollIndicator={false}
                        >
                            {/* Period */}
                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Period</Text>
                                <View style={styles.filterOptions}>
                                    {["week", "month", "year", "all"].map((range) => (
                                        <TouchableOpacity
                                            key={range}
                                            style={[
                                                styles.filterOption,
                                                dateRange === range && styles.filterOptionActive
                                            ]}
                                            onPress={() => setDateRange(range)}
                                        >
                                            <Text style={[
                                                styles.filterOptionText,
                                                dateRange === range && styles.filterOptionTextActive
                                            ]}>
                                                {range === "all" ? "All Time" : range.charAt(0).toUpperCase() + range.slice(1)}
                                            </Text>
                                            {dateRange === range && (
                                                <Ionicons name="checkmark" size={20} color="#FFF" />
                                            )}
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            {/* Type */}
                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Type</Text>
                                <View style={styles.filterOptions}>
                                    <TouchableOpacity
                                        style={[
                                            styles.filterOption,
                                            typeFilter === "" && styles.filterOptionActive
                                        ]}
                                        onPress={() => setTypeFilter("")}
                                    >
                                        <Text style={[
                                            styles.filterOptionText,
                                            typeFilter === "" && styles.filterOptionTextActive
                                        ]}>
                                            All Types
                                        </Text>
                                        {typeFilter === "" && (
                                            <Ionicons name="checkmark" size={20} color="#FFF" />
                                        )}
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[
                                            styles.filterOption,
                                            typeFilter === "expense" && styles.filterOptionExpense
                                        ]}
                                        onPress={() => setTypeFilter("expense")}
                                    >
                                        <Ionicons
                                            name="arrow-down-circle"
                                            size={20}
                                            color={typeFilter === "expense" ? "#FFF" : "#EF4444"}
                                        />
                                        <Text style={[
                                            styles.filterOptionText,
                                            typeFilter === "expense" && styles.filterOptionTextActive
                                        ]}>
                                            Expense
                                        </Text>
                                        {typeFilter === "expense" && (
                                            <Ionicons name="checkmark" size={20} color="#FFF" />
                                        )}
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[
                                            styles.filterOption,
                                            typeFilter === "income" && styles.filterOptionIncome
                                        ]}
                                        onPress={() => setTypeFilter("income")}
                                    >
                                        <Ionicons
                                            name="arrow-up-circle"
                                            size={20}
                                            color={typeFilter === "income" ? "#FFF" : "#22C55E"}
                                        />
                                        <Text style={[
                                            styles.filterOptionText,
                                            typeFilter === "income" && styles.filterOptionTextActive
                                        ]}>
                                            Income
                                        </Text>
                                        {typeFilter === "income" && (
                                            <Ionicons name="checkmark" size={20} color="#FFF" />
                                        )}
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* Status */}
                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Status</Text>
                                <View style={styles.filterOptions}>
                                    <TouchableOpacity
                                        style={[
                                            styles.filterOption,
                                            statusFilter === "" && styles.filterOptionActive
                                        ]}
                                        onPress={() => setStatusFilter("")}
                                    >
                                        <Text style={[
                                            styles.filterOptionText,
                                            statusFilter === "" && styles.filterOptionTextActive
                                        ]}>
                                            All Status
                                        </Text>
                                        {statusFilter === "" && (
                                            <Ionicons name="checkmark" size={20} color="#FFF" />
                                        )}
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[
                                            styles.filterOption,
                                            statusFilter === "completed" && styles.filterOptionCompleted
                                        ]}
                                        onPress={() => setStatusFilter("completed")}
                                    >
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={20}
                                            color={statusFilter === "completed" ? "#FFF" : "#22C55E"}
                                        />
                                        <Text style={[
                                            styles.filterOptionText,
                                            statusFilter === "completed" && styles.filterOptionTextActive
                                        ]}>
                                            Completed
                                        </Text>
                                        {statusFilter === "completed" && (
                                            <Ionicons name="checkmark" size={20} color="#FFF" />
                                        )}
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[
                                            styles.filterOption,
                                            statusFilter === "pending" && styles.filterOptionPending
                                        ]}
                                        onPress={() => setStatusFilter("pending")}
                                    >
                                        <Ionicons
                                            name="time"
                                            size={20}
                                            color={statusFilter === "pending" ? "#FFF" : "#F59E0B"}
                                        />
                                        <Text style={[
                                            styles.filterOptionText,
                                            statusFilter === "pending" && styles.filterOptionTextActive
                                        ]}>
                                            Pending
                                        </Text>
                                        {statusFilter === "pending" && (
                                            <Ionicons name="checkmark" size={20} color="#FFF" />
                                        )}
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {/* Sort */}
                            <View style={styles.filterSection}>
                                <Text style={styles.filterLabel}>Sort By</Text>
                                <View style={styles.filterOptions}>
                                    {[
                                        { key: "latest", label: "Latest", icon: "time-outline" },
                                        { key: "amount_desc", label: "Amount: High to Low", icon: "trending-down" },
                                        { key: "amount_asc", label: "Amount: Low to High", icon: "trending-up" },
                                        { key: "date_desc", label: "Date: Newest First", icon: "calendar" },
                                        { key: "date_asc", label: "Date: Oldest First", icon: "calendar-outline" }
                                    ].map((option) => (
                                        <TouchableOpacity
                                            key={option.key}
                                            style={[
                                                styles.filterOption,
                                                sort === option.key && styles.filterOptionActive
                                            ]}
                                            onPress={() => setSort(option.key)}
                                        >
                                            <Ionicons
                                                name={option.icon}
                                                size={20}
                                                color={sort === option.key ? "#FFF" : "#8D6E63"}
                                            />
                                            <Text style={[
                                                styles.filterOptionText,
                                                sort === option.key && styles.filterOptionTextActive
                                            ]}>
                                                {option.label}
                                            </Text>
                                            {sort === option.key && (
                                                <Ionicons name="checkmark" size={20} color="#FFF" />
                                            )}
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        </ScrollView>

                        {/* Modal Actions */}
                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={styles.clearButton}
                                onPress={clearFilters}
                            >
                                <Ionicons name="refresh-outline" size={20} color="#8D6E63" />
                                <Text style={styles.clearButtonText}>Reset</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.applyButton, isApplyingFilters && styles.applyButtonDisabled]}
                                onPress={applyFilters}
                                disabled={isApplyingFilters}
                            >
                                {isApplyingFilters ? (
                                    <ActivityIndicator size="small" color="#FFF" />
                                ) : (
                                    <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                                )}
                                <Text style={styles.applyButtonText}>
                                    {isApplyingFilters ? "Applying..." : "Apply Filters"}
                                </Text>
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

    headerCenter: {
        flex: 1,
        alignItems: "center",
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

    filterHeaderButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#FFF3E0",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
    },

    filterBadge: {
        position: "absolute",
        top: -4,
        right: -4,
        backgroundColor: "#EF4444",
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#FFF",
    },

    filterBadgeText: {
        color: "#FFF",
        fontSize: 10,
        fontWeight: "700",
    },

    // Search
    searchContainer: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 12,
    },

    searchInputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 46,
        borderWidth: 1.5,
        borderColor: "#FFE0B2",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },

    searchInput: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: "#4E342E",
        marginLeft: 10,
    },

    // Active Filters
    activeFiltersContainer: {
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: "#FFE0B2",
    },

    activeFiltersContent: {
        paddingHorizontal: 16,
        gap: 8,
    },

    activeFilterChip: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: "#FFF3E0",
        borderWidth: 1,
        borderColor: "#FFE0B2",
    },

    activeFilterText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#FF9800",
    },

    clearAllButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: "#FEE2E2",
        borderWidth: 1,
        borderColor: "#FECACA",
    },

    clearAllText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#EF4444",
    },

    // Count
    countContainer: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: "center",
    },

    countText: {
        fontSize: 12,
        fontWeight: "500",
        color: "#A1887F",
    },

    // List
    listContent: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 20,
    },

    // Load More
    loadMoreContainer: {
        paddingVertical: 16,
        alignItems: "center",
    },

    loadMoreButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 16,
        backgroundColor: "#FFF3E0",
        borderWidth: 1.5,
        borderColor: "#FFE0B2",
    },

    loadMoreText: {
        fontSize: 13,
        fontWeight: "600",
        color: "#FF9800",
    },

    // Floating Filter Button
    floatingFilterButton: {
        position: "absolute",
        right: 20,
        bottom: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "#FF9800",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#FF9800",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },

    floatingFilterBadge: {
        position: "absolute",
        top: -4,
        right: -4,
        backgroundColor: "#EF4444",
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: "#FF9800",
    },

    floatingFilterBadgeText: {
        color: "#FFF",
        fontSize: 11,
        fontWeight: "700",
    },

    // Modal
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

    filterOptionExpense: {
        backgroundColor: "#EF4444",
        borderColor: "#EF4444",
    },

    filterOptionIncome: {
        backgroundColor: "#22C55E",
        borderColor: "#22C55E",
    },

    filterOptionCompleted: {
        backgroundColor: "#22C55E",
        borderColor: "#22C55E",
    },

    filterOptionPending: {
        backgroundColor: "#F59E0B",
        borderColor: "#F59E0B",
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

    applyButtonDisabled: {
        backgroundColor: "#BDBDBD",
        shadowColor: "#BDBDBD",
        shadowOpacity: 0.2,
    },

    applyButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#FFFFFF",
    },

    // Loading Styles
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 60,
    },

    loadingText: {
        fontSize: 16,
        fontWeight: "500",
        color: "#8D6E63",
        marginTop: 16,
    },
};
