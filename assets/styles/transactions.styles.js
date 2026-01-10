import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    // Header
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingTop: 15,
        paddingBottom: 16,
        backgroundColor: COLORS.white,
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
        color: COLORS.textPrimary,
        letterSpacing: 0.3,
    },

    headerSubtitle: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textSecondary,
        marginTop: 2,
    },

    filterHeaderButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
    },

    filterBadge: {
        position: "absolute",
        top: -4,
        right: -4,
        backgroundColor: COLORS.error,
        width: 20,
        height: 20,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: COLORS.white,
    },

    filterBadgeText: {
        color: COLORS.white,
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
        backgroundColor: COLORS.white,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 46,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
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
        color: COLORS.textPrimary,
        marginLeft: 10,
    },

    // Active Filters
    activeFiltersContainer: {
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inputBorder,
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
        backgroundColor: COLORS.primaryFaint,
        borderWidth: 1,
        borderColor: COLORS.primaryLight,
    },

    activeFilterText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.primary,
    },

    clearAllButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: COLORS.errorBg,
        borderWidth: 1,
        borderColor: "#FECACA",
    },

    clearAllText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.error,
    },

    // Transaction Count
    countContainer: {
        paddingHorizontal: 16,
        paddingBottom: 8,
    },

    countText: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textMuted,
        textAlign: "center",
    },

    // List Content
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 40,
    },

    loadingText: {
        marginTop: 12,
        fontSize: 14,
        color: COLORS.textSecondary,
        fontWeight: "500",
    },

    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 100, // Extra padding for floating button
    },

    loadMoreContainer: {
        paddingVertical: 20,
        alignItems: "center",
    },

    loadMoreButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        backgroundColor: COLORS.warningBg,
        borderWidth: 1.5,
        borderColor: COLORS.warningBorder,
    },

    loadMoreText: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.warningText,
    },

    // Floating Button
    floatingFilterButton: {
        position: "absolute",
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },

    floatingFilterBadge: {
        position: "absolute",
        top: 0,
        right: 0,
        backgroundColor: COLORS.error,
        width: 22,
        height: 22,
        borderRadius: 11,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: COLORS.white,
    },

    floatingFilterBadgeText: {
        color: COLORS.white,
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
        backgroundColor: "rgba(0,0,0,0.4)",
    },

    modalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: "80%",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
    },

    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inputBorder,
    },

    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },

    modalScroll: {
        padding: 20,
    },

    filterSection: {
        marginBottom: 24,
    },

    filterLabel: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 12,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },

    filterOptions: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },

    filterOption: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        backgroundColor: COLORS.white,
    },

    filterOptionActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    filterOptionExpense: {
        backgroundColor: COLORS.error,
        borderColor: COLORS.error,
    },

    filterOptionIncome: {
        backgroundColor: COLORS.success,
        borderColor: COLORS.success,
    },

    filterOptionPending: {
        backgroundColor: COLORS.warning,
        borderColor: COLORS.warning,
    },

    filterOptionCompleted: {
        backgroundColor: COLORS.success,
        borderColor: COLORS.success,
    },

    filterOptionText: {
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },

    filterOptionTextActive: {
        color: COLORS.white,
        fontWeight: "600",
    },

    modalActions: {
        flexDirection: "row",
        padding: 20,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
        backgroundColor: COLORS.background, // Slight contrast
        paddingBottom: 30, // Safe area
    },

    clearButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        backgroundColor: COLORS.white,
    },

    clearButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },

    applyButton: {
        flex: 2,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 14,
        borderRadius: 16,
        backgroundColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    applyButtonDisabled: {
        opacity: 0.7,
    },

    applyButtonText: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.white,
    },
});
