import { useUser } from "@clerk/clerk-expo";
import { useRouter, useFocusEffect } from "expo-router";
import { Alert, FlatList, Image, RefreshControl, Text, TouchableOpacity, View } from "react-native";
import * as Linking from "expo-linking";
import { SignOutButton } from "@/components/SignOutButton";
import { useTransactions } from "../../hooks/useTransactions";
import { useEffect, useState, useCallback } from "react";
import PageLoader from "../../components/PageLoader";
import { styles } from "../../assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { BalanceCard } from "../../components/BalanceCard";
import { useSettings } from "../../hooks/useSettings";
import { useProfile } from "../../hooks/useProfile";
import { TransactionCard } from "../../components/TransactionCard";
import NoTransactionsFound from "../../components/NoTransactionsFound";
import { API_URL } from "../../constants/api";

// Helper functions for date ranges
const getDateRangeStart = (range) => {
  const now = new Date();
  switch (range) {
    case "week":
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return weekAgo.toISOString().slice(0, 10);
    case "month":
      return new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
    case "all":
    default:
      return null;
  }
};

const getDateRangeEnd = (range) => {
  const now = new Date();
  switch (range) {
    case "week":
    case "month":
      return now.toISOString().slice(0, 10);
    case "all":
    default:
      return null;
  }
};

export default function Page() {
  const { user } = useUser();
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [showPendingOnly, setShowPendingOnly] = useState(false);
  const { settings } = useSettings(user?.id);
  const { profile } = useProfile(user?.id);

  // Simplified home page - only show recent transactions
  const { transactions, summary, isLoading, loadData, deleteTransaction, updateTransaction } = useTransactions(
    user.id,
    { 
      status: showPendingOnly ? "pending" : "", 
      sort: "latest"
    },
    { page: 1, limit: 15 } // Only show 15 most recent
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Refresh data when screen comes into focus (e.g., returning from create screen)
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const filteredTransactions = showPendingOnly
    ? transactions.filter((t) => t.status === "pending")
    : transactions;

  const handleDelete = (id) => {
    Alert.alert("Delete Transaction", "Are you sure you want to delete this transaction?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteTransaction(id) },
    ]);
  };

  const handleMarkCompleted = (item) => updateTransaction(item.id, { status: "completed" });
  const handleCancel = (item) => updateTransaction(item.id, { status: "cancelled" });

  if (isLoading && !refreshing) return <PageLoader />;

  return (
    <View style={styles.container}>
      {/* STICKY HEADER */}
      <View style={styles.stickyHeader}>
        {/* Top Row: Logo, Welcome, Actions */}
        <View style={styles.headerTopRow}>
          {/* LEFT: Profile + Welcome (tap avatar to open profile) */}
          <View style={styles.headerLeft}>
            <TouchableOpacity onPress={() => router.push("/profile")}>
              {profile?.avatar_url ? (
                <Image source={{ uri: profile.avatar_url }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>
                    {(profile?.full_name || user?.emailAddresses[0]?.emailAddress || "?")
                      .toString()
                      .trim()
                      .charAt(0)
                      .toUpperCase()}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeLabel}>Welcome back,</Text>
              <Text style={styles.userName}>
                {profile?.full_name || user?.emailAddresses[0]?.emailAddress.split("@")[0]}
              </Text>
            </View>
          </View>

          {/* RIGHT: Profile + Settings + Logout */}
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton} onPress={() => router.push("/settings")}>
              <Ionicons name="settings-outline" size={24} color="#6B7280" />
            </TouchableOpacity>
            <SignOutButton />
          </View>
        </View>

        {/* Action Buttons Row */}
        {/* Action Buttons Row - Split into two rows */}
        <View style={styles.actionButtonsContainer}>
          <View style={styles.actionButtonsTopRow}>
            <TouchableOpacity style={styles.primaryActionButton} onPress={() => router.push("/create")}>
              <Ionicons name="add-circle" size={20} color="#FFF" />
              <Text style={styles.actionButtonText}>Add Transaction</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionButtonsBottomRow}>
            <TouchableOpacity style={styles.secondaryActionButton} onPress={() => router.push("/recurring")}>
              <Ionicons name="repeat-outline" size={20} color="#6366F1" />
              <Text style={styles.secondaryActionButtonText}>Recurring</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryActionButton} onPress={() => router.push("/reports")}>
              <Ionicons name="analytics-outline" size={20} color="#6366F1" />
              <Text style={styles.secondaryActionButtonText}>Reports</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryActionButton}
              onPress={async () => {
                const now = new Date();
                const start = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
                const end = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().slice(0, 10);
                const url = `${API_URL}/reports/export/${user.id}?startDate=${start}&endDate=${end}`;
                try {
                  await Linking.openURL(url);
                } catch {
                  alert("Unable to open URL");
                }
              }}
            >
              <Ionicons name="download-outline" size={20} color="#6366F1" />
              <Text style={styles.secondaryActionButtonText}>Export</Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>

      {/* SCROLLABLE CONTENT */}
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <>
            {/* Balance Card */}
            <View style={styles.balanceSection}>
              <BalanceCard summary={summary} userId={user.id} currencySymbol={settings?.currency || "₹"} />
            </View>

            {/* Transactions Header with Actions */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Transactions</Text>
              <View style={styles.headerActions}>
                <TouchableOpacity
                  style={[styles.toggleButton, showPendingOnly && styles.toggleButtonActive]}
                  onPress={() => setShowPendingOnly((v) => !v)}
                >
                  <Ionicons name="time-outline" size={18} color={showPendingOnly ? "#FFF" : "#6B7280"} />
                  <Text style={[styles.toggleButtonText, showPendingOnly && styles.toggleButtonTextActive]}>
                    {showPendingOnly ? "Show All" : "Pending Only"}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.viewAllButton}
                  onPress={() => router.push("/transactions")}
                >
                  <Ionicons name="list-outline" size={18} color="#6366F1" />
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        }
            renderItem={({ item }) => (
              <TransactionCard
                item={item}
                onDelete={handleDelete}
                onComplete={() => handleMarkCompleted(item)}
                onCancel={() => handleCancel(item)}
                currencySymbol={settings?.currency || "₹"}
                showActions={true}
              />
            )}
        ListEmptyComponent={<NoTransactionsFound />}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}
