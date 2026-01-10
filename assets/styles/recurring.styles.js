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

    generateButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.success,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: COLORS.success,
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
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: COLORS.inputBorder,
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
        color: COLORS.textPrimary,
        marginBottom: 3,
        letterSpacing: 0.2,
    },

    addSubtitle: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textSecondary,
    },

    // Form Card
    formCard: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    formHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inputBorder,
    },

    formTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.textPrimary,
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
        backgroundColor: COLORS.inputBg,
        paddingVertical: 12,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    typeCardExpense: {
        backgroundColor: COLORS.error,
        borderColor: COLORS.error,
    },

    typeCardIncome: {
        backgroundColor: COLORS.success,
        borderColor: COLORS.success,
    },

    typeText: {
        fontSize: 13,
        fontWeight: "700",
        color: COLORS.textSecondary,
        letterSpacing: 0.2,
    },

    typeTextActive: {
        color: COLORS.white,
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
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        borderRadius: 12,
        padding: 12,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },

    amountInput: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 48,
    },

    currencyPrefix: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.primary,
        marginRight: 8,
    },

    amountTextInput: {
        flex: 1,
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.textPrimary,
    },

    dateButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        borderRadius: 12,
        padding: 12,
        gap: 8,
    },

    dateText: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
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
        borderColor: COLORS.inputBorder,
    },

    cancelButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textSecondary,
        letterSpacing: 0.2,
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

    saveButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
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
        color: COLORS.textPrimary,
        marginBottom: 12,
        letterSpacing: 0.3,
    },

    // Recurring Card
    recurringCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 14,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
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
        color: COLORS.textPrimary,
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
        color: COLORS.textSecondary,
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
        backgroundColor: COLORS.inputBorder,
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
        backgroundColor: COLORS.errorBg,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
    },

    // Empty State
    emptyState: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 32,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    emptyTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginTop: 12,
        marginBottom: 6,
    },

    emptySubtitle: {
        fontSize: 13,
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: 18,
    },
});
