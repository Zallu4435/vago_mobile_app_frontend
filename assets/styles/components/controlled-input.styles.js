import { StyleSheet } from "react-native";
import { COLORS } from "../../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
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
        paddingHorizontal: 14,
        height: 50,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },
    errorBorder: {
        borderColor: COLORS.error,
    },
    multilineContainer: {
        height: "auto",
        paddingVertical: 12,
        minHeight: 90,
    },
    icon: {
        marginRight: 10,
    },
    prefix: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.primary,
        marginRight: 8,
    },
    input: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
        height: "100%",
    },
    multilineInput: {
        height: "100%",
        paddingTop: 0,
    },
    inputText: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
    },
    placeholderText: {
        color: COLORS.textMuted,
    },
    chevron: {
        marginLeft: 10,
    },
    errorText: {
        color: COLORS.error,
        fontSize: 12,
        marginTop: 4,
        marginLeft: 4,
    }
});
