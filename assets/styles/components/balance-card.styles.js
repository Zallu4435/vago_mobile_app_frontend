import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        marginHorizontal: 0,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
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
        color: COLORS.textSecondary,
        letterSpacing: 0.3,
    },

    balanceAmount: {
        fontSize: 28,
        fontWeight: "800",
        color: COLORS.textPrimary,
        letterSpacing: -0.5,
    },

    // Stats Section
    statsContainer: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 16,
        paddingTop: 14,
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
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
        color: COLORS.textSecondary,
        letterSpacing: 0.2,
    },

    statAmount: {
        fontSize: 13,
        fontWeight: "700",
        letterSpacing: 0.2,
    },

    statDivider: {
        width: 1,
        backgroundColor: COLORS.inputBorder,
    },

    // Budget Section
    budgetSection: {
        backgroundColor: COLORS.background,
        borderRadius: 14,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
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
        color: COLORS.textPrimary,
        letterSpacing: 0.2,
    },

    budgetAmount: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.primary,
        letterSpacing: 0.2,
    },

    // Progress Bar
    progressContainer: {
        gap: 8,
    },

    progressBar: {
        height: 8,
        backgroundColor: COLORS.inputBorder,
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
        color: COLORS.textSecondary,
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
        borderTopColor: COLORS.inputBorder,
    },

    categorySectionTitle: {
        fontSize: 11,
        fontWeight: "700",
        color: COLORS.textMuted,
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
        color: COLORS.textMuted,
        letterSpacing: 0.2,
        flex: 1,
    },

    categoryAmount: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
        flexShrink: 0,
    },

    categoryProgressBar: {
        height: 5,
        backgroundColor: COLORS.inputBorder,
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
        color: COLORS.textSecondary,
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
        color: COLORS.textSecondary,
    },

    // Edit Button
    editButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    editButtonText: {
        color: COLORS.white,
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
        backgroundColor: COLORS.white,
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
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },

    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 6,
        letterSpacing: 0.3,
    },

    modalSubtitle: {
        fontSize: 13,
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: 18,
    },

    inputContainer: {
        marginBottom: 20,
    },

    inputLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.textMuted,
        marginBottom: 8,
        letterSpacing: 0.2,
    },

    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.background,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        borderRadius: 14,
        paddingHorizontal: 14,
        height: 50,
    },

    currencyPrefix: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.primary,
        marginRight: 8,
    },

    input: {
        flex: 1,
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textPrimary,
    },

    modalActions: {
        flexDirection: "row",
        gap: 10,
    },

    cancelButton: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingVertical: 12,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    cancelButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textSecondary,
        letterSpacing: 0.3,
    },

    saveButton: {
        flex: 1,
        backgroundColor: COLORS.primary,
        paddingVertical: 12,
        borderRadius: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    saveButtonDisabled: {
        backgroundColor: COLORS.textMuted,
        shadowColor: COLORS.textMuted,
        shadowOpacity: 0.2,
    },

    saveButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
        letterSpacing: 0.3,
    },
});
