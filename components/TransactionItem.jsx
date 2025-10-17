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

export const TransactionItem = ({
  item,
  onDelete,
  onComplete,
  onCancel,
  onEdit,
  currencySymbol = "₹"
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
        {/* Main Content Row */}
        <View style={styles.mainRow}>
          {/* Category Icon */}
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: `${categoryConfig.color}15` },
            ]}
          >
            <Ionicons
              name={categoryConfig.icon}
              size={24}
              color={categoryConfig.color}
            />
          </View>

          {/* Transaction Info */}
          <View style={styles.infoContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <View style={styles.metaContainer}>
              <View style={styles.categoryBadge}>
                <Ionicons
                  name="pricetag"
                  size={12}
                  color="#8D6E63"
                />
                <Text style={styles.categoryText} numberOfLines={1}>
                  {item.category}
                </Text>
              </View>
              <Text style={styles.dateText}>
                {formatDate(item.date || item.created_at)}
              </Text>
            </View>
          </View>

          {/* Amount */}
          <View style={styles.amountContainer}>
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

            {/* Status Badge */}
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
            size={20}
            color="#A1887F"
          />
        </View>
      </TouchableOpacity>

      {/* Expanded Actions */}
      {isExpanded && (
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
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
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
    padding: 16,
  },

  mainRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    flexShrink: 0,
  },

  infoContainer: {
    flex: 1,
    marginRight: 12,
    minWidth: 0,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 6,
    letterSpacing: 0.2,
    lineHeight: 20,
  },

  metaContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFBF5",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 8,
    flex: 1,
    minWidth: 0,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
    flex: 1,
  },

  dateText: {
    fontSize: 11,
    fontWeight: "500",
    color: "#A1887F",
    flexShrink: 0,
  },

  amountContainer: {
    alignItems: "flex-end",
    minWidth: 90,
    flexShrink: 0,
    maxWidth: 120,
  },

  amount: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 6,
    letterSpacing: 0.2,
    textAlign: "right",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    maxWidth: 100,
    minWidth: 0,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },

  statusText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.2,
    flex: 1,
  },

  expandIndicator: {
    alignItems: "center",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
  },

  // Expanded Section
  actionsContainer: {
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFBF5",
  },

  notesSection: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  notesHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },

  notesLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  notesText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#6D4C41",
    lineHeight: 18,
  },

  actionButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },

  actionButtonText: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
};
