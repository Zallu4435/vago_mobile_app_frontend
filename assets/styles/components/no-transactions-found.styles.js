import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
        paddingVertical: 32,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        marginHorizontal: 16,
        marginTop: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    // Illustration
    illustrationContainer: {
        position: "relative",
        marginBottom: 24,
        alignItems: "center",
    },

    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
    },

    iconInnerCircle: {
        width: 84,
        height: 84,
        borderRadius: 42,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    decorativeElements: {
        position: "absolute",
        width: 150,
        height: 150,
    },

    decorativeDot: {
        position: "absolute",
        width: 10,
        height: 10,
        borderRadius: 5,
        opacity: 0.6,
    },

    // Content
    content: {
        alignItems: "center",
        marginBottom: 24,
    },

    title: {
        fontSize: 18,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginBottom: 10,
        letterSpacing: 0.3,
        textAlign: "center",
    },

    description: {
        fontSize: 13,
        fontWeight: "500",
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: 20,
        maxWidth: 280,
        paddingHorizontal: 4,
    },

    // Actions
    actions: {
        width: "100%",
        gap: 10,
        marginBottom: 24,
    },

    primaryButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: COLORS.primary,
        paddingVertical: 13,
        paddingHorizontal: 20,
        borderRadius: 14,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    primaryButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
        letterSpacing: 0.3,
    },

    secondaryButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        backgroundColor: COLORS.background,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    secondaryButtonText: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.primary,
        letterSpacing: 0.2,
    },

    // Tips Section
    tipsSection: {
        width: "100%",
        backgroundColor: COLORS.background,
        borderRadius: 14,
        padding: 14,
        gap: 10,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },

    tipItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    tipIcon: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
    },

    tipText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textPrimary,
        letterSpacing: 0.2,
    },
});
