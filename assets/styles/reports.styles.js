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
        backgroundColor: COLORS.background,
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
        color: COLORS.textPrimary,
        letterSpacing: 0.3,
    },

    headerSubtitle: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textSecondary,
        marginTop: 2,
    },

    filterButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primaryFaint,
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
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 14,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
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
        color: COLORS.textSecondary,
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
        color: COLORS.textPrimary,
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
        color: COLORS.primary,
    },

    periodSelector: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: COLORS.background,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    periodText: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },

    // Card
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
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
        color: COLORS.textPrimary,
        marginBottom: 2,
        letterSpacing: 0.2,
    },

    categoryPercentage: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textSecondary,
    },

    categoryAmount: {
        fontSize: 14,
        fontWeight: "800",
        color: COLORS.textPrimary,
        letterSpacing: 0.2,
    },

    progressBarContainer: {
        height: 6,
        backgroundColor: COLORS.background,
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
        color: COLORS.primary,
    },

    // Legend
    legend: {
        flexDirection: "row",
        gap: 16,
        marginBottom: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inputBorder,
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
        color: COLORS.textSecondary,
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
        color: COLORS.textPrimary,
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
        color: COLORS.textMuted,
    },

    barContainer: {
        gap: 5,
    },

    barRow: {
        height: 8,
        backgroundColor: COLORS.background,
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
        backgroundColor: COLORS.warningBg,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.warningBorder,
        marginBottom: 16,
    },

    insightIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: COLORS.warningBorder,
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
        color: COLORS.warningDark,
        marginBottom: 5,
        letterSpacing: 0.2,
    },

    insightText: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.warningText,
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
        color: COLORS.textMuted,
        marginTop: 10,
    },

    // Export Button
    exportButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: COLORS.primary,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 16,
        marginTop: 16,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    exportButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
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
        backgroundColor: COLORS.white,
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
        borderBottomColor: COLORS.inputBorder,
    },

    modalTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },

    modalScroll: {
        maxHeight: 500,
    },

    filterSection: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inputBorder,
    },

    filterLabel: {
        fontSize: 13,
        fontWeight: "700",
        color: COLORS.textSecondary,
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
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    filterOptionActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    filterOptionText: {
        flex: 1,
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.textPrimary,
    },

    filterOptionTextActive: {
        color: COLORS.white,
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
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        minWidth: 80,
        alignItems: "center",
    },

    monthOptionActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    monthOptionText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textPrimary,
    },

    monthOptionTextActive: {
        color: COLORS.white,
    },

    modalActions: {
        flexDirection: "row",
        gap: 12,
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
    },

    clearButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        paddingVertical: 14,
        borderRadius: 16,
        backgroundColor: COLORS.background,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    clearButtonText: {
        fontSize: 14,
        fontWeight: "700",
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

    applyButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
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
        color: COLORS.textSecondary,
    },

    dateInput: {
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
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
        backgroundColor: COLORS.primaryFaint,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    quickDateButtonText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.primary,
    },

    // Loading Styles
    exportButtonDisabled: {
        opacity: 0.6,
    },
});
