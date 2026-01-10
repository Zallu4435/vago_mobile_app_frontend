import { View, Text, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatDate } from "../lib/utils";
import { useState } from "react";
import { styles } from "../assets/styles/components/transaction-card.styles";
import { COLORS } from "../constants/colors";

import { CATEGORY_CONFIG } from "../constants/categories";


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
    color: COLORS.textSecondary
  };

  const status = item.status || "completed";

  // Status configuration
  const statusConfig = {
    pending: { color: COLORS.warning, bg: COLORS.primaryFaint, label: "Pending" },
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
                <Ionicons name="pricetag" size={12} color={COLORS.textSecondary} />
                <Text style={styles.categoryText} numberOfLines={1}>
                  {item.category}
                </Text>
              </View>

              <View style={styles.dateRow}>
                <Ionicons name="calendar" size={12} color={COLORS.textSecondary} />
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
                { color: isIncome ? COLORS.success : COLORS.error },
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
            color={COLORS.textMuted}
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


