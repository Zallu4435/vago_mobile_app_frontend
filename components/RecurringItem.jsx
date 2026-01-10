import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { formatCurrency, formatShortDate, getDaysUntil } from "../lib/utils";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/recurring-item.styles";

import { CATEGORY_ICONS } from "../constants/categories";


export function RecurringItem({ item, currency, onDelete }) {
    const getProgressColor = (days) => {
        if (days < 0) return COLORS.error;
        if (days <= 7) return COLORS.warning;
        if (days <= 14) return COLORS.warningText;
        return COLORS.success;
    };


    const daysUntil = getDaysUntil(item.nextDate || item.next_date);
    const progressColor = getProgressColor(daysUntil);
    const icon = CATEGORY_ICONS[item.category] || "pricetag";

    return (
        <View style={styles.recurringCard}>
            {/* LEFT SECTION */}
            <View
                style={[
                    styles.categoryIconContainer,
                    {
                        backgroundColor:
                            item.type === "income" ? COLORS.successBg : COLORS.errorBg,
                    },
                ]}
            >
                <Ionicons
                    name={icon}
                    size={24}
                    color={item.type === "income" ? COLORS.success : COLORS.error}
                />
            </View>

            {/* MIDDLE SECTION */}
            <View style={styles.recurringContent}>
                <View style={styles.recurringHeader}>
                    <Text style={styles.recurringTitle}>{item.title}</Text>
                    <Text
                        style={[
                            styles.recurringAmount,
                            {
                                color: item.type === "income" ? COLORS.success : COLORS.error,
                            },
                        ]}
                    >
                        {item.type === "income" ? "+" : "-"}
                        {formatCurrency(item.amount, currency)}
                    </Text>
                </View>

                <View style={styles.recurringMeta}>
                    <View style={styles.metaItem}>
                        <Ionicons name="pricetag-outline" size={14} color={COLORS.textSecondary} />
                        <Text style={styles.metaText}>{item.category}</Text>
                    </View>
                    <View style={styles.metaItem}>
                        <Ionicons name="calendar-outline" size={14} color={COLORS.textSecondary} />
                        <Text style={styles.metaText}>
                            {formatShortDate(item.nextDate || item.next_date)}
                        </Text>
                    </View>
                </View>

                {/* PROGRESS INDICATOR */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                {
                                    width: `${Math.max(0, Math.min(100, ((30 - daysUntil) / 30) * 100))}%`,
                                    backgroundColor: progressColor,
                                },
                            ]}
                        />
                    </View>
                    <Text style={[styles.daysText, { color: progressColor }]}>
                        {daysUntil < 0
                            ? "Overdue"
                            : daysUntil === 0
                                ? "Today"
                                : daysUntil === 1
                                    ? "Tomorrow"
                                    : `${daysUntil} days`}
                    </Text>
                </View>
            </View>

            {/* RIGHT SECTION */}
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => onDelete(item.id)}
            >
                <Ionicons name="trash-outline" size={22} color={COLORS.error} />
            </TouchableOpacity>
        </View>
    );
}


