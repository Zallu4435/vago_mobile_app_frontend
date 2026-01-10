import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    loadingContent: {
        alignItems: "center",
        marginBottom: 100,
    },

    logoContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: COLORS.primaryLight,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 32,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },

    spinner: {
        marginBottom: 20,
    },

    loadingText: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textSecondary,
        letterSpacing: 0.3,
    },

    brandingContainer: {
        position: "absolute",
        bottom: 40,
        alignItems: "center",
    },

    appName: {
        fontSize: 20,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginBottom: 6,
        letterSpacing: 0.5,
    },

    tagline: {
        fontSize: 13,
        fontWeight: "500",
        color: COLORS.textMuted,
        letterSpacing: 0.2,
    },
});
