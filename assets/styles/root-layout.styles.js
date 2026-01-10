import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
    // Loading Container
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
        bottom: 60,
        alignItems: "center",
    },

    appName: {
        fontSize: 24,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginBottom: 8,
        letterSpacing: 0.5,
    },

    tagline: {
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textMuted,
        letterSpacing: 0.2,
    },

    // Error Container
    errorContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: 32,
    },

    errorIcon: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: COLORS.errorBg,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
    },

    errorTitle: {
        fontSize: 22,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginBottom: 12,
        letterSpacing: 0.3,
        textAlign: "center",
    },

    errorMessage: {
        fontSize: 15,
        fontWeight: "500",
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: 22,
        maxWidth: 320,
    },
});
