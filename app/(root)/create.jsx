import {
  View,
  Text,
  Alert,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ControlledInput } from "../../components/ControlledInput";
import { formatFullDate, toISODate } from "../../lib/utils";
import { transactionsApi } from "../../services/api/transactions";
import { createTransactionSchema } from "../../validations/transactionSchema";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useState, useEffect } from "react";
import { COLORS } from "../../constants/colors";
import { Ionicons } from "@expo/vector-icons";
import OtherCategoryModal from "../../components/OtherCategoryModal";
import { ScreenHeader } from "../../components/ScreenHeader";
import { StyledInput } from "../../components/StyledInput";
import { TypeSelector } from "../../components/TypeSelector";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSettings } from "../../hooks/useSettings";
import { CategoryPicker } from "../../components/CategoryPicker";
import { styles } from "@/assets/styles/create.styles";

import { INITIAL_CATEGORIES } from "../../constants/categories";


const CreateScreen = () => {
  const router = useRouter();
  const { user } = useUser();
  const { settings } = useSettings(user?.id);

  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(createTransactionSchema),
    defaultValues: {
      user_id: user?.id || "",
      title: "",
      amount: undefined,
      category: "",
      type: "expense",
      date: new Date(),
      status: "completed",
      notes: ""
    }
  });

  const formValues = watch();
  const queryClient = useQueryClient();

  // Load user_id when available
  useEffect(() => {
    if (user?.id) {
      setValue("user_id", user.id);
    }
  }, [user?.id]);

  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [isOtherModalVisible, setIsOtherModalVisible] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Derive isExpense UI state from form value or default
  const isExpense = formValues.type === "expense";

  const createMutation = useMutation({
    mutationFn: (data) => {
      const formattedAmount = data.type === "expense"
        ? -Math.abs(data.amount || 0)
        : Math.abs(data.amount || 0);

      const payload = {
        ...data,
        amount: formattedAmount,
        date: toISODate(data.date),
      };
      return transactionsApi.create(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["transactions"]);
      queryClient.invalidateQueries(["balance"]);
      // Also invalidate recurring if needed interaction exists, but mostly budget/balance
      Alert.alert("Success", "Transaction created successfully");
      router.back();
    },
    onError: (err) => {
      Alert.alert("Error", err.message || "Failed to create transaction");
    }
  });

  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  const isLoading = createMutation.isPending;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <ScreenHeader
        title="New Transaction"
        actionIcon="checkmark-circle"
        onActionPress={handleSubmit(onSubmit)}
        actionButton={isLoading && <ActivityIndicator size="small" color="#FF9800" />}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* TYPE SELECTOR */}
        <TypeSelector
          value={formValues.type || "expense"}
          onChange={(val) => setValue("type", val)}
        />

        {/* AMOUNT INPUT CARD */}
        <View style={styles.amountCard}>
          <Text style={styles.amountLabel}>Amount</Text>
          <View style={styles.amountInputContainer}>
            <Text style={styles.currencySymbol}>{settings?.currency || "₹"}</Text>
            <Controller
              control={control}
              name="amount"
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <TextInput
                  style={styles.amountInput}
                  placeholder="0.00"
                  placeholderTextColor="#BCAAA4"
                  value={value ? String(value) : ""}
                  onChangeText={(text) => onChange(parseFloat(text) || undefined)}
                  keyboardType="decimal-pad"
                />
              )}
            />
          </View>
          {errors.amount && <Text style={{ color: "#EF4444", fontSize: 12, marginTop: 4 }}>{errors.amount.message}</Text>}
        </View>

        {/* FORM CARD */}
        <View style={styles.formCard}>
          <ControlledInput
            control={control}
            name="title"
            label="Title"
            placeholder="e.g., Grocery shopping"
            icon="create-outline"
          />

          <ControlledInput
            control={control}
            name="date"
            label="Date"
            value={formValues.date ? formatFullDate(formValues.date) : "Select Date"}
            icon="calendar-outline"
            onPress={() => setShowDatePicker(true)}
          />
          {showDatePicker && (
            <DateTimePicker
              value={formValues.date instanceof Date ? formValues.date : new Date()}
              mode="date"
              display="default"
              onChange={(e, d) => {
                setShowDatePicker(Platform.OS === "ios");
                if (d) setValue("date", d);
              }}
            />
          )}

          {/* STATUS SELECTOR */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Status</Text>
            <View style={styles.statusGrid}>
              {["completed", "pending", "cancelled"].map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[
                    styles.statusChip,
                    formValues.status === s && (s === "completed" ? styles.statusChipCompleted : s === "pending" ? styles.statusChipPending : styles.statusChipCancelled)
                  ]}
                  onPress={() => setValue("status", s)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={s === "completed" ? "checkmark-circle" : s === "pending" ? "time-outline" : "close-circle"}
                    size={18}
                    color={formValues.status === s ? "#FFF" : (s === "completed" ? "#22C55E" : s === "pending" ? "#F59E0B" : "#EF4444")}
                  />
                  <Text style={[styles.statusText, formValues.status === s && styles.statusTextActive]}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <ControlledInput
            control={control}
            name="notes"
            label="Notes (optional)"
            placeholder="Add additional details..."
            icon="document-text-outline"
            multiline
            numberOfLines={3}
          />
        </View>

        {/* CATEGORY SECTION */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Category</Text>
          <CategoryPicker
            categories={categories}
            selectedCategory={formValues.category}
            onSelect={(name) => setValue("category", name)}
            onOtherSelect={() => setIsOtherModalVisible(true)}
          />
          {errors.category && <Text style={{ color: "#EF4444", fontSize: 12, marginTop: 8 }}>{errors.category.message}</Text>}
        </View>
      </ScrollView>

      <OtherCategoryModal
        visible={isOtherModalVisible}
        onClose={() => setIsOtherModalVisible(false)}
        existingNames={categories.map((c) => c.name)}
        onConfirm={(name) => {
          const newCategory = {
            id: `custom-${Date.now()}`,
            name,
            icon: "pricetag-outline",
            color: "#FF9800",
          };
          setCategories((prev) => [
            newCategory,
            ...prev.filter((c) => c.id !== "other"),
            { id: "other", name: "Other", icon: "ellipsis-horizontal", color: "#64748B" },
          ]);
          setValue("category", name);
          setIsOtherModalVisible(false);
        }}
      />
    </KeyboardAvoidingView>
  );
};



export default CreateScreen;