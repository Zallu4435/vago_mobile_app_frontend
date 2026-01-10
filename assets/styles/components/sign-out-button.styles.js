import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    // Icon variant (circular button)
    iconVariant: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.errorBg,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: COLORS.error,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 3,
    },

    // Button variant (with text)
    buttonVariant: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        backgroundColor: COLORS.errorBg,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: COLORS.errorBg,
        shadowColor: COLORS.error,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
    },

    buttonText: {
        fontSize: 15,
        fontWeight: "700",
        color: COLORS.error,
        letterSpacing: 0.3,
    },

    // Text variant (minimal)
    textVariant: {
        paddingVertical: 8,
        paddingHorizontal: 12,
    },

    textOnly: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.error,
        letterSpacing: 0.2,
    },
});
