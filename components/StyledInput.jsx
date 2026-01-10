import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/styled-input.styles";

export const StyledInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    icon,
    keyboardType = "default",
    multiline = false,
    numberOfLines = 1,
    prefix,
    onPress, // If provided, acts as a button (e.g. for Date Picker)
}) => {
    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}

            {onPress ? (
                <TouchableOpacity style={styles.inputContainer} onPress={onPress}>
                    {icon && <Ionicons name={icon} size={20} color={COLORS.textSecondary} style={styles.icon} />}
                    <Text style={[styles.inputText, !value && styles.placeholderText]}>
                        {value || placeholder}
                    </Text>
                    <Ionicons name="chevron-down" size={20} color={COLORS.textMuted} style={styles.chevron} />
                </TouchableOpacity>
            ) : (
                <View style={[styles.inputContainer, multiline && styles.multilineContainer]}>
                    {icon && <Ionicons name={icon} size={20} color={COLORS.textSecondary} style={styles.icon} />}
                    {prefix && <Text style={styles.prefix}>{prefix}</Text>}
                    <TextInput
                        style={[styles.input, multiline && styles.multilineInput]}
                        value={value}
                        onChangeText={onChangeText}
                        placeholder={placeholder}
                        placeholderTextColor={COLORS.textMuted}
                        keyboardType={keyboardType}
                        multiline={multiline}
                        numberOfLines={numberOfLines}
                        textAlignVertical={multiline ? "top" : "center"}
                    />
                </View>
            )}
        </View>
    );
};
