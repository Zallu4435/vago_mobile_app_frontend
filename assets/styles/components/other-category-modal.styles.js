import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
    },

    modalCard: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 24,
        elevation: 12,
    },

    // Header
    modalHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
        gap: 10,
    },

    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
    },

    headerTextContainer: {
        flex: 1,
    },

    modalTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 2,
        letterSpacing: 0.3,
    },

    modalSubtitle: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textSecondary,
    },

    closeButton: {
        padding: 4,
    },

    // Input Section
    inputSection: {
        marginBottom: 16,
    },

    inputLabel: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textSecondary,
        marginBottom: 8,
        letterSpacing: 0.2,
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.inputBg,
        borderRadius: 14,
        paddingHorizontal: 12,
        height: 50,
        borderWidth: 2,
        borderColor: COLORS.inputBorder,
    },

    inputContainerError: {
        borderColor: COLORS.errorBg,
        backgroundColor: COLORS.errorBg,
    },

    inputIconWrapper: {
        width: 30,
        height: 30,
        borderRadius: 8,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 8,
    },

    input: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },

    clearButton: {
        padding: 4,
        marginLeft: 6,
    },

    inputFooter: {
        marginTop: 6,
        paddingHorizontal: 4,
    },

    errorContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },

    errorText: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.error,
    },

    characterCount: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textMuted,
        textAlign: "right",
    },

    // Suggestions
    suggestionsSection: {
        marginBottom: 16,
    },

    suggestionsTitle: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
        marginBottom: 8,
        letterSpacing: 0.3,
        textTransform: "uppercase",
    },

    suggestionChips: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 6,
    },

    suggestionChip: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: COLORS.background,
        paddingVertical: 7,
        paddingHorizontal: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    suggestionText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },

    // Actions
    modalActions: {
        flexDirection: "row",
        gap: 10,
    },

    cancelButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        backgroundColor: COLORS.background,
        paddingVertical: 12,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    cancelButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textSecondary,
        letterSpacing: 0.2,
    },

    confirmButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        backgroundColor: COLORS.primary,
        paddingVertical: 12,
        borderRadius: 14,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    confirmButtonDisabled: {
        opacity: 0.5,
    },

    confirmButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
        letterSpacing: 0.2,
    },
});
