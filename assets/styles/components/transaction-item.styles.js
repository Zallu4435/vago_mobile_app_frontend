import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        marginBottom: 12,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    card: {
        padding: 16,
    },

    mainRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },

    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
        flexShrink: 0,
    },

    infoContainer: {
        flex: 1,
        marginRight: 12,
        minWidth: 0,
    },

    title: {
        fontSize: 15,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 6,
        letterSpacing: 0.2,
        lineHeight: 20,
    },

    metaContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },

    categoryBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: COLORS.background,
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 8,
        flex: 1,
        minWidth: 0,
    },

    categoryText: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
        flex: 1,
    },

    dateText: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textMuted,
        flexShrink: 0,
    },

    amountContainer: {
        alignItems: "flex-end",
        minWidth: 90,
        flexShrink: 0,
        maxWidth: 120,
    },

    amount: {
        fontSize: 15,
        fontWeight: "800",
        marginBottom: 6,
        letterSpacing: 0.2,
        textAlign: "right",
    },

    statusBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 8,
        maxWidth: 100,
        minWidth: 0,
    },

    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },

    statusText: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.2,
        flex: 1,
    },

    expandIndicator: {
        alignItems: "center",
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
    },

    // Expanded Section
    actionsContainer: {
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: COLORS.background,
    },

    notesSection: {
        marginBottom: 12,
        padding: 12,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    notesHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginBottom: 6,
    },

    notesLabel: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textSecondary,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },

    notesText: {
        fontSize: 13,
        fontWeight: "500",
        color: COLORS.textPrimary,
        lineHeight: 18,
    },

    actionButtons: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },

    actionButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: COLORS.white,
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 2,
        elevation: 1,
    },

    actionButtonText: {
        fontSize: 13,
        fontWeight: "700",
        letterSpacing: 0.2,
    },
});
