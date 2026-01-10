import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
  Platform,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ControlledInput } from "../../components/ControlledInput";
import { createRecurringSchema } from "../../validations/recurringSchema";
import { ScreenHeader } from "../../components/ScreenHeader";
import { TypeSelector } from "../../components/TypeSelector";
import { recurringApi } from "../../services/api/recurring";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { RecurringItem } from "../../components/RecurringItem";
import { formatFullDate, toISODate } from "../../lib/utils";
import { useSettings } from "../../hooks/useSettings";
import DateTimePicker from "@react-native-community/datetimepicker";
import PageLoader from "../../components/PageLoader";
import { styles } from "@/assets/styles/recurring.styles";
import { COLORS } from "@/constants/colors";


export default function RecurringPage() {
  const router = useRouter();
  const { user } = useUser();
  const { settings } = useSettings(user?.id);
  const currency = settings?.currency || "₹";
  const queryClient = useQueryClient();

  // React Hook Form
  const { control, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    resolver: zodResolver(createRecurringSchema),
    defaultValues: {
      title: "",
      amount: undefined,
      type: "expense",
      category: "",
      next_date: new Date(),
      repeat_interval: "monthly",
    }
  });

  const formValues = watch();

  const [showAddForm, setShowAddForm] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // --- React Query ---

  // 1. Fetch Items
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["recurring", user?.id],
    queryFn: () => recurringApi.getAll(user.id),
    enabled: !!user?.id,
  });

  // 2. Create Mutation
  const createMutation = useMutation({
    mutationFn: (data) => {
      const payload = {
        ...data,
        next_date: toISODate(data.next_date),
      };
      return recurringApi.create(user.id, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["recurring", user?.id]);
      reset();
      setShowAddForm(false);
      Alert.alert("Success", "Recurring transaction added");
    },
    onError: (err) => {
      Alert.alert("Error", err.message || "Failed to add item");
    }
  });

  // 3. Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => recurringApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["recurring", user?.id]);
    },
    onError: (err) => {
      Alert.alert("Error", err.message || "Failed to delete");
    }
  });

  // 4. Materialize Mutation
  const materializeMutation = useMutation({
    mutationFn: () => recurringApi.materialize(user.id),
    onSuccess: () => {
      Alert.alert("Success", "Generated current month instances");
    },
    onError: (err) => {
      Alert.alert("Error", err.message || "Failed to generate");
    }
  });

  // --- Handlers ---
  const onSubmit = (data) => {
    createMutation.mutate(data);
  };

  const remove = (id) => {
    Alert.alert("Delete Recurring", "Are you sure you want to delete this recurring transaction?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteMutation.mutate(id),
      },
    ]);
  };

  const materialize = () => {
    Alert.alert(
      "Generate Transactions",
      "This will create transactions for all recurring items due this month. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Generate",
          onPress: () => materializeMutation.mutate(),
        },
      ]
    );
  };

  if (isLoading && items.length === 0) {
    return <PageLoader message="Loading recurring transactions..." />;
  }

  const isAdding = createMutation.isPending;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScreenHeader
        title="Recurring"
        subtitle={`${items.length} active`}
        actionIcon="flash"
        onActionPress={materialize}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ADD NEW BUTTON */}
        {!showAddForm && (
          <TouchableOpacity
            style={styles.addNewButton}
            onPress={() => setShowAddForm(true)}
            activeOpacity={0.7}
          >
            <View style={styles.addIconContainer}>
              <Ionicons name="add-circle" size={32} color={COLORS.primary} />
            </View>
            <View style={styles.addTextContainer}>
              <Text style={styles.addTitle}>Add Recurring Transaction</Text>
              <Text style={styles.addSubtitle}>Set up automatic income or expenses</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}

        {/* ADD FORM */}
        {showAddForm && (
          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>New Recurring Transaction</Text>
              <TouchableOpacity onPress={() => setShowAddForm(false)}>
                <Ionicons name="close-circle" size={28} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* TYPE SELECTOR */}
            <TypeSelector
              value={formValues.type || "expense"}
              onChange={(val) => setValue("type", val)}
            />

            {/* FORM INPUTS */}
            <ControlledInput
              control={control}
              name="title"
              label="Title"
              placeholder="e.g., Netflix Subscription"
            />

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Amount</Text>
              <View style={styles.amountInput}>
                <Text style={styles.currencyPrefix}>{currency}</Text>
                <Controller
                  control={control}
                  name="amount"
                  render={({ field: { onChange, value }, fieldState: { error } }) => (
                    <TextInput
                      placeholder="0.00"
                      value={value ? String(value) : ""}
                      onChangeText={(text) => onChange(parseFloat(text) || undefined)}
                      keyboardType="decimal-pad"
                      style={styles.amountTextInput}
                      placeholderTextColor={COLORS.textMuted}
                    />
                  )}
                />
              </View>
              {errors.amount && <Text style={{ color: COLORS.error, fontSize: 12, marginTop: 4 }}>{errors.amount.message}</Text>}
            </View>

            <ControlledInput
              control={control}
              name="category"
              label="Category"
              placeholder="e.g., Bills"
            />

            <ControlledInput
              control={control}
              name="next_date"
              label="Next Payment Date"
              value={formValues.next_date ? formatFullDate(formValues.next_date) : "Select Date"}
              onPress={() => setShowDatePicker(true)}
              icon="calendar-outline"
            />
            {showDatePicker && (
              <DateTimePicker
                value={formValues.next_date instanceof Date ? formValues.next_date : new Date()}
                mode="date"
                display="default"
                onChange={(e, d) => {
                  setShowDatePicker(Platform.OS === "ios");
                  if (d) setValue("next_date", d);
                }}
              />
            )}

            {/* ACTION BUTTONS */}
            <View style={styles.formActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowAddForm(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveButton, isAdding && styles.saveButtonDisabled]}
                onPress={handleSubmit(onSubmit)}
                disabled={isAdding}
              >
                {isAdding ? (
                  <Ionicons name="hourglass-outline" size={20} color={COLORS.white} />
                ) : (
                  <Ionicons name="checkmark-circle" size={20} color={COLORS.white} />
                )}
                <Text style={styles.saveButtonText}>
                  {isAdding ? "Adding..." : "Add Recurring"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* RECURRING LIST */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Your Recurring Transactions</Text>

          {items.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="repeat-outline" size={64} color={COLORS.textMuted} />
              <Text style={styles.emptyTitle}>No Recurring Transactions</Text>
              <Text style={styles.emptySubtitle}>
                Add recurring income or expenses to track them automatically
              </Text>
            </View>
          ) : (
            items.map((item) => (
              <RecurringItem
                key={item.id}
                item={item}
                currency={currency}
                onDelete={remove}
              />
            ))
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

