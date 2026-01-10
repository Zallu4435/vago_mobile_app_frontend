import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 20,
    },
    card: {
        flex: 1,
        backgroundColor: COLORS.cardConfig,
        borderRadius: 16,
        padding: 16,
        alignItems: "center",
        justifyContent: "center",
        minHeight: 110,
        borderWidth: 2,
        borderColor: COLORS.inputBorder,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        position: "relative",
    },
    expenseActive: {
        backgroundColor: COLORS.error,
        borderColor: COLORS.error,
    },
    incomeActive: {
        backgroundColor: COLORS.success,
        borderColor: COLORS.success,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.errorBg, // Default for expense idle
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 10,
    },
    iconActive: {
        backgroundColor: "rgba(255, 255, 255, 0.2)",
    },
    label: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textPrimary,
        letterSpacing: 0.3,
    },
    textActive: {
        color: COLORS.white,
    },
    checkmark: {
        position: "absolute",
        top: 10,
        right: 10,
    },
});
