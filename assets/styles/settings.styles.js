import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    // Header
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingTop: 15,
        paddingBottom: 16,
        backgroundColor: COLORS.white,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 4,
    },

    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
    },

    headerTextContainer: {
        flex: 1,
        marginLeft: 12,
    },

    headerTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: COLORS.textPrimary,
        letterSpacing: 0.3,
    },

    headerSubtitle: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textSecondary,
        marginTop: 2,
    },

    saveHeaderButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.successBg,
        justifyContent: "center",
        alignItems: "center",
    },

    // Scroll View
    scrollView: {
        flex: 1,
    },

    scrollContent: {
        padding: 16,
        paddingBottom: 32,
    },

    // User Card
    userCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.primary,
        borderRadius: 20,
        padding: 16,
        marginBottom: 20,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    avatarContainer: {
        marginRight: 12,
    },

    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "rgba(255, 255, 255, 0.3)",
    },

    avatarText: {
        fontSize: 24,
        fontWeight: "800",
        color: COLORS.white,
    },

    userInfo: {
        flex: 1,
    },

    userName: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.white,
        marginBottom: 3,
        letterSpacing: 0.3,
    },

    userEmail: {
        fontSize: 13,
        fontWeight: "500",
        color: "rgba(255, 255, 255, 0.85)",
    },

    // Section
    section: {
        marginBottom: 20,
    },

    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.textSecondary,
        marginBottom: 10,
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },

    // Setting Card
    settingCard: {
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
        borderColor: COLORS.inputBorder,
    },

    dangerCard: {
        borderWidth: 1,
        borderColor: COLORS.errorBg,
    },

    settingHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 10,
    },

    settingRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    settingLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    settingIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },

    settingContent: {
        flex: 1,
    },

    settingTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textPrimary,
        marginBottom: 2,
        letterSpacing: 0.2,
    },

    settingDescription: {
        fontSize: 12,
        fontWeight: "500",
        color: COLORS.textSecondary,
        lineHeight: 16,
    },

    settingValue: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.inputBg,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    settingValueText: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.textPrimary,
        flex: 1,
    },

    // Picker
    pickerContainer: {
        marginTop: 10,
        backgroundColor: COLORS.inputBg,
        borderRadius: 12,
        overflow: "hidden",
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    pickerOption: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.inputBorder,
    },

    pickerOptionActive: {
        backgroundColor: COLORS.primaryFaint,
    },

    pickerOptionLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: 10,
    },

    currencySymbol: {
        fontSize: 22,
        fontWeight: "800",
        color: COLORS.textPrimary,
        width: 32,
        textAlign: "center",
    },

    pickerOptionTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.textPrimary,
        marginBottom: 2,
    },

    pickerOptionCode: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textSecondary,
    },

    // Pills
    pill: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 16,
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    pillActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },

    pillText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textSecondary,
    },

    pillTextActive: {
        color: COLORS.white,
    },

    // Save Button
    saveButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        backgroundColor: COLORS.primary,
        paddingVertical: 14,
        borderRadius: 16,
        marginTop: 6,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },

    saveButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.white,
        letterSpacing: 0.3,
    },

    saveButtonDisabled: {
        opacity: 0.7,
    },

    // Version
    versionContainer: {
        alignItems: "center",
        marginTop: 20,
        paddingVertical: 14,
    },

    versionText: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textMuted,
        marginBottom: 3,
    },

    versionSubtext: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textMuted, // Keep as it is or use a muted color
    },
});
