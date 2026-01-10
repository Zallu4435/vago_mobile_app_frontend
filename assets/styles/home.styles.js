import { StyleSheet } from "react-native";
import { COLORS } from "../../constants/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // Very light warm tint
  },

  // ============================================
  // STICKY HEADER
  // ============================================
  stickyHeader: {
    backgroundColor: COLORS.white,
    paddingTop: 15,
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primaryFaint, // Light orange tint
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12, // Changed from 20
  },

  // LEFT SIDE
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  avatar: {
    width: 44, // Changed from 48
    height: 44, // Changed from 48
    borderRadius: 22, // Changed from 24
    marginRight: 10, // Changed from 12
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  avatarPlaceholder: {
    width: 44, // Changed from 48
    height: 44, // Changed from 48
    borderRadius: 22, // Changed from 24
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10, // Changed from 12
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
  },

  avatarText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700",
  },

  welcomeContainer: {
    flex: 1,
    minWidth: 0
  },

  welcomeLabel: {
    fontSize: 12,
    color: COLORS.textSecondary, // Warm brown-gray
    fontWeight: "500",
    marginBottom: 2,
  },

  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.textPrimary, // Dark warm brown
  },

  // RIGHT SIDE
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6, // Changed from 8
    flexShrink: 0, // Added
  },

  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background, // Very light warm tint
    justifyContent: "center",
    alignItems: "center",
  },

  // ============================================
  // ACTION BUTTONS
  // ============================================
  actionButtonsContainer: {
    gap: 10,
  },

  actionButtonsTopRow: {
    flexDirection: "row",
  },

  primaryActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: 12, // Changed from 14
    borderRadius: 14, // Changed from 12
    gap: 6, // Changed from 8
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  actionButtonText: {
    color: COLORS.white,
    fontSize: 14, // Changed from 15
    fontWeight: "600",
  },

  actionButtonsBottomRow: {
    flexDirection: "row",
    gap: 10,
  },

  secondaryActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryFaint,
    paddingVertical: 10, // Changed from 12
    paddingHorizontal: 4, // Added
    borderRadius: 14, // Changed from 12
    gap: 4, // Changed from 6
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
    minWidth: 0, // Added
  },

  secondaryActionButtonText: {
    color: COLORS.primaryDark,
    fontSize: 11, // Changed from 13
    fontWeight: "600",
    flexShrink: 1, // Added
    textAlign: "center", // Added
  },

  // ============================================
  // SCROLLABLE CONTENT
  // ============================================
  listContent: {
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 24,
  },

  balanceSection: {
    paddingHorizontal: 8,
    paddingTop: 16, // leave as is for top
    paddingBottom: 12,
  },

  // ============================================
  // SECTION HEADER
  // ============================================
  sectionHeader: {
    paddingHorizontal: 8,
    paddingVertical: 12, // leave as is for vertical
    // Remove: flexDirection, justifyContent, alignItems
  },

  sectionTitle: {
    fontSize: 18, // Changed from 20
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: 10, // Added
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap", // Added
  },

  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // Changed from 6
    paddingHorizontal: 12, // Changed from 14
    paddingVertical: 8,
    borderRadius: 16, // Changed from 20
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },

  toggleButtonActive: {
    backgroundColor: COLORS.primary, // Soft orange
    borderColor: COLORS.primary,
  },

  toggleButtonText: {
    fontSize: 12, // Changed from 13
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  toggleButtonTextActive: {
    color: COLORS.white,
  },

  viewAllButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // Changed from 6
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.cardSecondary, // Changed from #EEF2FF
    borderWidth: 1.5, // Changed from 1.5
    borderColor: COLORS.inputBorder, // Changed from #C7D2FE
  },

  viewAllText: {
    fontSize: 12, // Changed from 13
    fontWeight: "600",
    color: COLORS.primary, // Changed from #6366F1
  },

  // ============================================
  // FILTER CHIPS
  // ============================================
  filterRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 16,
  },

  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.errorBg,
    borderWidth: 1.5,
    borderColor: COLORS.errorBg,
  },

  filterChipExpense: {
    backgroundColor: COLORS.error,
    borderColor: COLORS.error,
  },

  filterChipIncome: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },

  filterChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.error,
  },

  filterChipTextActive: {
    color: COLORS.white,
  },

  sortChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.warningBg, // Light yellow background
    borderWidth: 1.5,
    borderColor: COLORS.warningBorder, // Yellow border
    marginLeft: "auto",
  },

  sortChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.warningText, // Dark yellow-orange text
  },

  // Date Filter Styles
  dateFilterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
    paddingHorizontal: 4,
  },

  dateFilterLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginRight: 4,
  },

  dateFilterChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: COLORS.background,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
  },

  dateFilterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  dateFilterText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  dateFilterTextActive: {
    color: COLORS.white,
  },

  // Count Row
  countRow: {
    paddingHorizontal: 4,
    marginBottom: 8,
  },

  countText: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.textMuted,
    textAlign: "center",
  },

  // Load More Styles
  loadMoreContainer: {
    paddingVertical: 20,
    alignItems: "center",
  },

  loadMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: COLORS.warningBg,
    borderWidth: 1.5,
    borderColor: COLORS.warningBorder,
  },

  loadMoreText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.warningText,
  },
});
