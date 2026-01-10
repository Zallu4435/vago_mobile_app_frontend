import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    content: {
        alignItems: "center",
        justifyContent: "center",
    },

    logoContainer: {
        width: 104,
        height: 104,
        borderRadius: 52,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 28,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },

    logoInner: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    spinner: {
        marginBottom: 18,
    },

    loadingText: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.textSecondary,
        letterSpacing: 0.3,
        marginBottom: 20,
        textAlign: "center",
    },

    dotsContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },

    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.primary,
    },
});
