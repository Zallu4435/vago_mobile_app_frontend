import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/screen-header.styles";

export const ScreenHeader = ({
    title,
    subtitle,
    showBack = true,
    actionIcon,
    onActionPress,
    actionButton
}) => {
    const router = useRouter();

    return (
        <View style={styles.header}>
            {showBack && (
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
            )}

            <View style={[styles.textContainer, !showBack && { marginLeft: 0 }]}>
                <Text style={styles.title}>{title}</Text>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>

            {actionButton ? (
                actionButton
            ) : actionIcon ? (
                <TouchableOpacity style={styles.actionButton} onPress={onActionPress}>
                    <Ionicons name={actionIcon} size={22} color={COLORS.white} />
                </TouchableOpacity>
            ) : (
                <View style={styles.placeholder} />
            )}
        </View>
    );
};
