import { useState } from "react";
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";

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
              <Ionicons name="add-circle" size={28} color="#FF9800" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.modalTitle}>Add Custom Category</Text>
              <Text style={styles.modalSubtitle}>Create a personalized category</Text>
            </View>
            <TouchableOpacity style={styles.closeButton} onPress={resetAndClose}>
              <Ionicons name="close-circle" size={28} color="#8D6E63" />
            </TouchableOpacity>
          </View>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Category Name</Text>
            <View style={[styles.inputContainer, error && styles.inputContainerError]}>
              <View style={styles.inputIconWrapper}>
                <Ionicons name="pricetag" size={20} color="#FF9800" />
              </View>
              <TextInput
                style={styles.input}
                placeholder="e.g., Gifts, Healthcare, Hobbies"
                placeholderTextColor="#A1887F"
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
                  <Ionicons name="close-circle" size={20} color="#A1887F" />
                </TouchableOpacity>
              )}
            </View>
            
            {/* Character Counter */}
            <View style={styles.inputFooter}>
              {error ? (
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={14} color="#EF4444" />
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
                    <Ionicons name="add" size={14} color="#FF9800" />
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
              <Ionicons name="close-circle-outline" size={20} color="#8D6E63" />
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.confirmButton, !name.trim() && styles.confirmButtonDisabled]} 
              onPress={handleAdd}
              activeOpacity={0.7}
              disabled={!name.trim()}
            >
              <Ionicons name="checkmark-circle" size={20} color="#FFF" />
              <Text style={styles.confirmButtonText}>Add Category</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },

  modalCard: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },

  // Header
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 10,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTextContainer: {
    flex: 1,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 2,
    letterSpacing: 0.3,
  },

  modalSubtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
  },

  closeButton: {
    padding: 4,
  },

  // Input Section
  inputSection: {
    marginBottom: 16,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
    marginBottom: 8,
    letterSpacing: 0.2,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBF5",
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50,
    borderWidth: 2,
    borderColor: "#FFE0B2",
  },

  inputContainerError: {
    borderColor: "#FEE2E2",
    backgroundColor: "#FEF2F2",
  },

  inputIconWrapper: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },

  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
  },

  clearButton: {
    padding: 4,
    marginLeft: 6,
  },

  inputFooter: {
    marginTop: 6,
    paddingHorizontal: 4,
  },

  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  errorText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#EF4444",
  },

  characterCount: {
    fontSize: 11,
    fontWeight: "500",
    color: "#A1887F",
    textAlign: "right",
  },

  // Suggestions
  suggestionsSection: {
    marginBottom: 16,
  },

  suggestionsTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
    marginBottom: 8,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },

  suggestionChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  suggestionChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFF9F0",
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FFE0B2",
  },

  suggestionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
  },

  // Actions
  modalActions: {
    flexDirection: "row",
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FFF9F0",
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  cancelButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8D6E63",
    letterSpacing: 0.2,
  },

  confirmButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FF9800",
    paddingVertical: 12,
    borderRadius: 14,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  confirmButtonDisabled: {
    opacity: 0.5,
  },

  confirmButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },
});

