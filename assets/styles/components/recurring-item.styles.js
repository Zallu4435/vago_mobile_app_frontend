import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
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
        fontWeight: "700",
    },
    recurringMeta: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 10,
    },
    metaItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    metaText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        fontWeight: "500",
    },
    progressContainer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    progressBar: {
        flex: 1,
        height: 6,
        backgroundColor: COLORS.primaryFaint,
        borderRadius: 3,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        borderRadius: 3,
    },
    daysText: {
        fontSize: 11,
        fontWeight: "700",
        minWidth: 50,
        textAlign: "right",
    },
    deleteButton: {
        padding: 8,
        marginLeft: 4,
    },
});
