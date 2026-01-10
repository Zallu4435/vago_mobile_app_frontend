import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/category-picker.styles";

export function CategoryPicker({ categories, selectedCategory, onSelect, onOtherSelect }) {
    return (
        <View style={styles.categoryGrid}>
            {categories.map((category) => {
                const isSelected = selectedCategory === category.name;
                return (
                    <TouchableOpacity
                        key={category.id}
                        style={[
                            styles.categoryCard,
                            isSelected && styles.categoryCardActive,
                        ]}
                        onPress={() => {
                            if (category.name === "Other") {
                                onOtherSelect();
                                return;
                            }
                            onSelect(category.name);
                        }}
                        activeOpacity={0.7}
                    >
                        <View
                            style={[
                                styles.categoryIconContainer,
                                { backgroundColor: isSelected ? category.color : `${category.color}15` },
                            ]}
                        >
                            <Ionicons
                                name={category.icon}
                                size={24}
                                color={isSelected ? COLORS.white : category.color}
                            />
                        </View>
                        <Text
                            style={[
                                styles.categoryName,
                                isSelected && styles.categoryNameActive,
                            ]}
                            numberOfLines={2}
                        >
                            {category.name}
                        </Text>
                        {isSelected && (
                            <View style={[styles.categoryCheckmark, { backgroundColor: category.color }]}>
                                <Ionicons name="checkmark" size={12} color={COLORS.white} />
                            </View>
                        )}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}
