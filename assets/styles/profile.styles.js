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
        backgroundColor: "#FFF9F0",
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

    editButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primaryFaint,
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

    // Profile Header Card
    profileHeaderCard: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 20,
        alignItems: "center",
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    avatarSection: {
        position: "relative",
        marginBottom: 14,
    },

    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: COLORS.primaryLight,
    },

    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: COLORS.primaryLight,
    },

    avatarText: {
        fontSize: 36,
        fontWeight: "800",
        color: COLORS.white,
        letterSpacing: 0.5,
    },

    avatarEditButton: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: COLORS.white,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },

    profileInfo: {
        alignItems: "center",
        width: "100%",
    },

    profileName: {
        fontSize: 20,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginBottom: 5,
        letterSpacing: 0.3,
    },

    profileEmail: {
        fontSize: 13,
        fontWeight: "500",
        color: COLORS.textSecondary,
        marginBottom: 10,
    },

    profileBio: {
        fontSize: 13,
        fontWeight: "500",
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: 18,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: COLORS.primaryLight,
        width: "100%",
    },

    // Stats Section
    statsSection: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 16,
    },

    statCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 14,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    statIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
        marginTop: 0,
    },

    statValue: {
        fontSize: 20,
        fontWeight: "800",
        color: COLORS.textPrimary,
        marginBottom: 3,
        letterSpacing: 0.2,
    },

    statLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
        textAlign: "center",
    },

    // Section Title
    sectionTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.textSecondary,
        marginBottom: 10,
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },

    // Edit Section
    editSection: {
        marginBottom: 16,
    },

    formCard: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    inputGroup: {
        marginBottom: 16,
    },

    inputLabel: {
        fontSize: 12,
        fontWeight: "600",
        color: "#6D4C41",
        marginBottom: 6,
        letterSpacing: 0.2,
    },

    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.inputBg,
        borderRadius: 14,
        paddingHorizontal: 12,
        height: 48,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    input: {
        flex: 1,
        fontSize: 14,
        fontWeight: "500",
        color: COLORS.textPrimary,
        marginLeft: 8,
    },

    inputDisabled: {
        backgroundColor: "#FFF9F0",
    },

    inputTextDisabled: {
        color: COLORS.textMuted,
    },

    inputHint: {
        fontSize: 11,
        fontWeight: "500",
        color: COLORS.textMuted,
        marginTop: 5,
        marginLeft: 4,
    },

    textAreaContainer: {
        height: 90,
        alignItems: "flex-start",
        paddingVertical: 12,
    },

    textAreaIcon: {
        alignSelf: "flex-start",
        marginTop: 2,
    },

    textArea: {
        height: 66,
        textAlignVertical: "top",
    },

    // Action Buttons
    actionButtons: {
        flexDirection: "row",
        gap: 10,
    },

    cancelButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        backgroundColor: "#FFF9F0",
        paddingVertical: 14,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },

    cancelButtonText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textSecondary,
        letterSpacing: 0.2,
    },

    saveButton: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        backgroundColor: COLORS.primary,
        paddingVertical: 14,
        borderRadius: 16,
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
        letterSpacing: 0.2,
    },

    // Info Section
    infoSection: {
        marginBottom: 16,
    },

    infoCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    infoItem: {
        paddingVertical: 10,
    },

    infoLeft: {
        flexDirection: "row",
        alignItems: "center",
    },

    infoIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: COLORS.primaryFaint,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },

    infoContent: {
        flex: 1,
    },

    infoLabel: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSecondary,
        marginBottom: 3,
        letterSpacing: 0.2,
    },

    infoValue: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.textPrimary,
    },

    infoDivider: {
        height: 1,
        backgroundColor: COLORS.inputBorder,
    },

    statusBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },

    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 3.5,
        backgroundColor: COLORS.success,
    },

    statusText: {
        fontSize: 13,
        fontWeight: "700",
        color: COLORS.success,
    },

    // Actions Section
    actionsSection: {
        marginBottom: 16,
    },

    actionCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: COLORS.white,
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
        borderWidth: 1,
        borderColor: COLORS.primaryFaint,
    },

    actionLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    actionIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },

    actionText: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.textPrimary,
        letterSpacing: 0.2,
    },
});
