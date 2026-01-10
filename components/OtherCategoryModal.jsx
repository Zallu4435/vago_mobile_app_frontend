import { useState } from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { styles } from "@/assets/styles/components/other-category-modal.styles";

export default function OtherCategoryModal({ visible, onClose, onConfirm, existingNames = [] }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const resetAndClose = () => {
    setName("");
    setError("");
    Keyboard.dismiss();
    onClose?.();
  };

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter a category name");
      return;
    }
    if (trimmed.length < 2) {
      setError("Category name must be at least 2 characters");
      return;
    }
    const exists = existingNames.some((n) => n.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setError("This category already exists");
      return;
    }
    onConfirm?.(trimmed);
    setName("");
    setError("");
    Keyboard.dismiss();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={resetAndClose}
      statusBarTranslucent
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={resetAndClose}
      >
        <TouchableOpacity
          style={styles.modalCard}
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="add-circle" size={28} color={COLORS.primary} />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.modalTitle}>Add Custom Category</Text>
              <Text style={styles.modalSubtitle}>Create a personalized category</Text>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={resetAndClose}>
              <Ionicons name="close-circle" size={28} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Category Name</Text>
            <View style={[styles.inputContainer, error && styles.inputContainerError]}>
              <View style={styles.inputIconWrapper}>
                <Ionicons name="pricetag" size={20} color={COLORS.primary} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="e.g., Gifts, Healthcare, Hobbies"
                placeholderTextColor={COLORS.textMuted}
                value={name}
                onChangeText={(t) => {
                  setName(t);
                  if (error) setError("");
                }}
                maxLength={30}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleAdd}
              />
              {name.length > 0 && (
                <TouchableOpacity onPress={() => setName("")} style={styles.clearButton}>
                  <Ionicons name="close-circle" size={20} color={COLORS.textMuted} />
                </TouchableOpacity>
              )}
            </View>

            {/* Character Counter */}
            <View style={styles.inputFooter}>
              {error ? (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={14} color={COLORS.error} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : (
                <Text style={styles.characterCount}>{name.length}/30 characters</Text>
              )}
            </View>
          </View>

          {/* Suggestions */}
          {!name && (
            <View style={styles.suggestionsSection}>
              <Text style={styles.suggestionsTitle}>Suggestions</Text>
              <View style={styles.suggestionChips}>
                {["Gifts", "Healthcare", "Hobbies", "Education"].map((suggestion) => (
                  <TouchableOpacity
                    key={suggestion}
                    style={styles.suggestionChip}
                    onPress={() => setName(suggestion)}
                  >
                    <Ionicons name="add" size={14} color={COLORS.primary} />
                    <Text style={styles.suggestionText}>{suggestion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.modalActions}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={resetAndClose}
              activeOpacity={0.7}
            >
              <Ionicons name="close-circle-outline" size={20} color={COLORS.textSecondary} />
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.confirmButton, !name.trim() && styles.confirmButtonDisabled]}
              onPress={handleAdd}
              activeOpacity={0.7}
              disabled={!name.trim()}
            >
              <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
              <Text style={styles.confirmButtonText}>Add Category</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

