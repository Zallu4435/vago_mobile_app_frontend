import { View, Text, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatDate } from "../lib/utils";
import { useState } from "react";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/transaction-item.styles";

import { CATEGORY_CONFIG } from "../constants/categories";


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
    color: COLORS.textSecondary
  };

  const status = item.status || "completed";

  // Status configuration
  const statusConfig = {
    pending: { color: COLORS.warning, bg: COLORS.warningBg, label: "Pending" },
    completed: { color: COLORS.success, bg: COLORS.successBg, label: "Completed" },
    cancelled: { color: COLORS.error, bg: COLORS.errorBg, label: "Cancelled" },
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
                  color={COLORS.textSecondary}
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
                { color: isIncome ? COLORS.success : COLORS.error },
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
            color={COLORS.textMuted}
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
                <Ionicons name="document-text" size={14} color={COLORS.textSecondary} />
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
                  <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                  <Text style={[styles.actionButtonText, { color: COLORS.success }]}>
                    Complete
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onCancel}
                >
                  <Ionicons name="close-circle" size={18} color={COLORS.warning} />
                  <Text style={[styles.actionButtonText, { color: COLORS.warning }]}>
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
                <Ionicons name="create" size={18} color={COLORS.primary} />
                <Text style={[styles.actionButtonText, { color: COLORS.primary }]}>
                  Edit
                </Text>
              </TouchableOpacity>
            )}

            {/* Delete Button */}
            <TouchableOpacity
              style={styles.actionButton}
              onPress={handleDelete}
            >
              <Ionicons name="trash" size={18} color={COLORS.error} />
              <Text style={[styles.actionButtonText, { color: COLORS.error }]}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};
