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

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary,
    letterSpacing: 0.3,
  },

  saveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  saveButtonDisabled: {
    opacity: 0.6,
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  // Type Section
  typeSection: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  typeCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 120,
    borderWidth: 2,
    borderColor: COLORS.inputBorder,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    position: "relative",
  },

  typeCardExpense: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },

  typeCardIncome: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },

  typeIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.errorBg,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  typeIconContainerExpense: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },

  typeIconContainerIncome: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },

  typeLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.textPrimary,
    letterSpacing: 0.3,
  },

  typeLabelActive: {
    color: COLORS.white,
  },

  typeCheckmark: {
    position: "absolute",
    top: 10,
    right: 10,
  },

  // Amount Card
  amountCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.inputBorder, // Using inputBorder as a close match
  },

  amountLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 10,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },

  amountInputContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },

  currencySymbol: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.primary,
    marginRight: 6,
    lineHeight: 36,
  },

  amountInput: {
    flex: 1,
    fontSize: 36,
    fontWeight: "800",
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
    padding: 0,
    margin: 0,
    includeFontPadding: false,
    textAlignVertical: "bottom",
  },

  // Form Card
  formCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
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

  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.textPrimary,
    marginLeft: 10,
  },

  dateText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.textPrimary,
    marginLeft: 10,
  },

  notesContainer: {
    height: 90,
    alignItems: "flex-start",
    paddingVertical: 14,
  },

  notesIcon: {
    alignSelf: "flex-start",
    marginTop: 2,
  },

  notesInput: {
    height: 62,
    textAlignVertical: "top",
    paddingTop: 0,
  },

  // Status Grid
  statusGrid: {
    flexDirection: "row",
    gap: 6,
  },

  statusChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    backgroundColor: COLORS.inputBg,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
  },

  statusChipCompleted: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },

  statusChipPending: {
    backgroundColor: COLORS.warning,
    borderColor: COLORS.warning,
  },

  statusChipCancelled: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },

  statusText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  statusTextActive: {
    color: COLORS.white,
  },

  // Category Section
  categorySection: {
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  categoryCard: {
    width: "31%",
    aspectRatio: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    position: "relative",
  },

  categoryCardActive: {
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },

  categoryIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },

  categoryName: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.textSecondary,
    textAlign: "center",
    letterSpacing: 0.2,
    lineHeight: 13,
  },

  categoryNameActive: {
    color: COLORS.textPrimary,
    fontWeight: "700",
  },

  categoryCheckmark: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },

  // Loading
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },

  loadingText: {
    marginTop: 14,
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
});
