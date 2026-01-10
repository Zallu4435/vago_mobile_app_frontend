import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        marginBottom: 10,
        backgroundColor: COLORS.white,
        borderRadius: 14,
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
        padding: 14,
    },

    mainContent: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 6,
    },

    // Left Section - Icon
    iconSection: {
        marginRight: 10,
    },

    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },

    // Center Section - Details
    detailsSection: {
        flex: 1,
        marginRight: 10,
        minWidth: 0,
    },

    title: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 6,
        letterSpacing: 0.2,
    },

    metaInfo: {
        gap: 4,
    },

    categoryRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },

    categoryText: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
        flex: 1,
    },

    dateRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },

    dateText: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textMuted,
        flex: 1,
    },

    // Right Section - Amount & Status
    rightSection: {
        alignItems: "flex-end",
        minWidth: 90,
        flexShrink: 0,
    },

    amount: {
        fontSize: 14,
        fontWeight: "800",
        marginBottom: 6,
        letterSpacing: 0.2,
        textAlign: "right",
    },

    statusBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 3,
        paddingVertical: 3,
        paddingHorizontal: 6,
        borderRadius: 6,
        alignSelf: "flex-end",
    },

    statusDot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
    },

    statusText: {
        fontSize: 9,
        fontWeight: "700",
        letterSpacing: 0.2,
    },

    // Expand Indicator
    expandIndicator: {
        alignItems: "center",
        paddingTop: 6,
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
    },

    // Expanded Section
    actionsContainer: {
        borderTopWidth: 1,
        borderTopColor: COLORS.inputBorder,
        paddingHorizontal: 14,
        paddingVertical: 10,
        backgroundColor: COLORS.background,
    },

    notesSection: {
        marginBottom: 10,
        padding: 10,
        backgroundColor: COLORS.white,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    notesHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginBottom: 5,
    },

    notesLabel: {
        fontSize: 10,
        fontWeight: "700",
        color: COLORS.textSecondary,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },

    notesText: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textPrimary, // Was #6D4C41, textPrimary is #4E342E, close enough or maybe textSecondary
        lineHeight: 16,
    },

    actionButtons: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 6,
    },

    actionButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: COLORS.white,
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 2,
        elevation: 1,
    },

    actionButtonText: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 0.2,
    },
});
