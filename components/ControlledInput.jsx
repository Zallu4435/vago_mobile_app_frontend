import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Controller } from "react-hook-form";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/controlled-input.styles";

export const ControlledInput = ({
    control,
    name,
    rules,
    label,
    placeholder,
    icon,
    keyboardType = "default",
    multiline = false,
    numberOfLines = 1,
    prefix,
    onPress, // If provided, acts as a button (e.g. for Date Picker)
}) => {
    return (
        <Controller
            control={control}
            name={name}
            rules={rules}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <View style={styles.container}>
                    {label && <Text style={styles.label}>{label}</Text>}

                    {onPress ? (
                        <TouchableOpacity
                            style={[styles.inputContainer, error && styles.errorBorder]}
                            onPress={onPress}
                        >
                            {icon && <Ionicons name={icon} size={20} color={COLORS.textSecondary} style={styles.icon} />}
                            <Text style={[styles.inputText, !value && styles.placeholderText]}>
                                {value ? value : placeholder}
                            </Text>
                            <Ionicons name="chevron-down" size={20} color={COLORS.textMuted} style={styles.chevron} />
                        </TouchableOpacity>
                    ) : (
                        <View style={[styles.inputContainer, multiline && styles.multilineContainer, error && styles.errorBorder]}>
                            {icon && <Ionicons name={icon} size={20} color={COLORS.textSecondary} style={styles.icon} />}
                            {prefix && <Text style={styles.prefix}>{prefix}</Text>}
                            <TextInput
                                style={[styles.input, multiline && styles.multilineInput]}
                                value={value?.toString()} // Ensure value is a string
                                onChangeText={onChange}
                                onBlur={onBlur}
                                placeholder={placeholder}
                                placeholderTextColor={COLORS.textMuted}
                                keyboardType={keyboardType}
                                multiline={multiline}
                                numberOfLines={numberOfLines}
                                textAlignVertical={multiline ? "top" : "center"}
                            />
                        </View>
                    )}
                    {error && <Text style={styles.errorText}>{error.message}</Text>}
                </View>
            )}
        />
    );
};
