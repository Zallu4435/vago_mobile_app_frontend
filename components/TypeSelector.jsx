import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/type-selector.styles";

export const TypeSelector = ({ value, onChange }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.card, value === "expense" && styles.expenseActive]}
                onPress={() => onChange("expense")}
                activeOpacity={0.7}
            >
                <View style={[styles.iconContainer, value === "expense" && styles.iconActive, value === "income" && { backgroundColor: COLORS.successBg }]}>
                    <Ionicons
                        name="arrow-down-circle"
                        size={28} // Slightly smaller than before to fit uniformly
                        color={value === "expense" ? COLORS.white : COLORS.error}
                    />
                </View>
                <Text style={[styles.label, value === "expense" && styles.textActive]}>
                    Expense
                </Text>
                {value === "expense" && (
                    <View style={styles.checkmark}>
                        <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
                    </View>
                )}
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.card, value === "income" && styles.incomeActive]}
                onPress={() => onChange("income")}
                activeOpacity={0.7}
            >
                <View style={[styles.iconContainer, value === "income" && styles.iconActive, { backgroundColor: value === "income" ? "rgba(255, 255, 255, 0.2)" : COLORS.successBg }]}>
                    <Ionicons
                        name="arrow-up-circle"
                        size={28}
                        color={value === "income" ? COLORS.white : COLORS.success}
                    />
                </View>
                <Text style={[styles.label, value === "income" && styles.textActive]}>
                    Income
                </Text>
                {value === "income" && (
                    <View style={styles.checkmark}>
                        <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
                    </View>
                )}
            </TouchableOpacity>
        </View>
    );
};
