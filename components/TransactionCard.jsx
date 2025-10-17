import { View, Text, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatDate } from "../lib/utils";
import { useState } from "react";

// Enhanced category mapping with colors
const CATEGORY_CONFIG = {
  "Food & Drinks": { icon: "fast-food", color: "#F59E0B" },
  Shopping: { icon: "cart", color: "#EC4899" },
  Transportation: { icon: "car", color: "#3B82F6" },
  Entertainment: { icon: "film", color: "#8B5CF6" },
  Bills: { icon: "receipt", color: "#EF4444" },
  Income: { icon: "cash", color: "#22C55E" },
  Salary: { icon: "wallet", color: "#10B981" },
  Other: { icon: "ellipsis-horizontal", color: "#8D6E63" },
};

export const TransactionCard = ({
  item,
  onDelete,
  onComplete,
  onCancel,
  onEdit,
  currencySymbol = "₹",
  showActions = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const isIncome = parseFloat(item.amount) > 0;
  const categoryConfig = CATEGORY_CONFIG[item.category] || {
    icon: "pricetag-outline",
    color: "#8D6E63"
  };

  const status = item.status || "completed";

  // Status configuration
  const statusConfig = {
    pending: { color: "#F59E0B", bg: "#FFF3E0", label: "Pending" },
    completed: { color: "#22C55E", bg: "#DCFCE7", label: "Completed" },
    cancelled: { color: "#EF4444", bg: "#FEE2E2", label: "Cancelled" },
  };

  const currentStatus = statusConfig[status] || statusConfig.completed;

  const handleDelete = () => {
    Alert.alert(
      "Delete Transaction",
      "Are you sure you want to delete this transaction? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDelete(item.id)
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => setIsExpanded(!isExpanded)}
        activeOpacity={0.7}
      >
        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Left: Icon */}
          <View style={styles.iconSection}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: `${categoryConfig.color}20` },
              ]}
            >
              <Ionicons
                name={categoryConfig.icon}
                size={22}
                color={categoryConfig.color}
              />
            </View>
          </View>

          {/* Center: Transaction Details */}
          <View style={styles.detailsSection}>
            <Text style={styles.title} numberOfLines={1}>
              {item.title}
            </Text>

            <View style={styles.metaInfo}>
              <View style={styles.categoryRow}>
                <Ionicons name="pricetag" size={12} color="#8D6E63" />
                <Text style={styles.categoryText} numberOfLines={1}>
                  {item.category}
                </Text>
              </View>

              <View style={styles.dateRow}>
                <Ionicons name="calendar" size={12} color="#8D6E63" />
                <Text style={styles.dateText} numberOfLines={1}>
                  {formatDate(item.date || item.created_at)}
                </Text>
              </View>
            </View>
          </View>

          {/* Right: Amount & Status */}
          <View style={styles.rightSection}>
            <Text
              style={[
                styles.amount,
                { color: isIncome ? "#22C55E" : "#EF4444" },
              ]}
            >
              {isIncome ? "+" : "-"}
              {currencySymbol}
              {Math.abs(parseFloat(item.amount)).toFixed(2)}
            </Text>

            <View
              style={[
                styles.statusBadge,
                { backgroundColor: currentStatus.bg },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: currentStatus.color },
                ]}
              />
              <Text
                style={[styles.statusText, { color: currentStatus.color }]}
                numberOfLines={1}
              >
                {currentStatus.label}
              </Text>
            </View>
          </View>
        </View>

        {/* Expand/Collapse Indicator */}
        <View style={styles.expandIndicator}>
          <Ionicons
            name={isExpanded ? "chevron-up" : "chevron-down"}
            size={18}
            color="#A1887F"
          />
        </View>
      </TouchableOpacity>

      {/* Expanded Actions */}
      {isExpanded && showActions && (
        <View style={styles.actionsContainer}>
          {/* Notes Section */}
          {item.notes && (
            <View style={styles.notesSection}>
              <View style={styles.notesHeader}>
                <Ionicons name="document-text" size={14} color="#8D6E63" />
                <Text style={styles.notesLabel}>Notes</Text>
              </View>
              <Text style={styles.notesText}>{item.notes}</Text>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {/* Pending Actions */}
            {status === "pending" && (
              <>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onComplete}
                >
                  <Ionicons name="checkmark-circle" size={18} color="#22C55E" />
                  <Text style={[styles.actionButtonText, { color: "#22C55E" }]}>
                    Complete
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onCancel}
                >
                  <Ionicons name="close-circle" size={18} color="#F59E0B" />
                  <Text style={[styles.actionButtonText, { color: "#F59E0B" }]}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </>
            )}

            {/* Edit Button */}
            {onEdit && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => onEdit(item)}
              >
                <Ionicons name="create" size={18} color="#FF9800" />
                <Text style={[styles.actionButtonText, { color: "#FF9800" }]}>
                  Edit
                </Text>
              </TouchableOpacity>
            )}

            {/* Delete Button */}
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash" size={18} color="#EF4444" />
              <Text style={[styles.actionButtonText, { color: "#EF4444" }]}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = {
  container: {
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  card: {
    padding: 14,
  },

  mainContent: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  // Left Section - Icon
  iconSection: {
    marginRight: 10,
  },

  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  // Center Section - Details
  detailsSection: {
    flex: 1,
    marginRight: 10,
    minWidth: 0,
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 6,
    letterSpacing: 0.2,
  },

  metaInfo: {
    gap: 4,
  },

  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
    flex: 1,
  },

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  dateText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#A1887F",
    flex: 1,
  },

  // Right Section - Amount & Status
  rightSection: {
    alignItems: "flex-end",
    minWidth: 90,
    flexShrink: 0,
  },

  amount: {
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 6,
    letterSpacing: 0.2,
    textAlign: "right",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderRadius: 6,
    alignSelf: "flex-end",
  },

  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },

  statusText: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  // Expand Indicator
  expandIndicator: {
    alignItems: "center",
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
  },

  // Expanded Section
  actionsContainer: {
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#FFFBF5",
  },

  notesSection: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  notesHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginBottom: 5,
  },

  notesLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#8D6E63",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  notesText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#6D4C41",
    lineHeight: 16,
  },

  actionButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },

  actionButtonText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
};

