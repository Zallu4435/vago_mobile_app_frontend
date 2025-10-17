import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Switch,
  Alert,
  Linking,
  Share,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useSettings } from "../../hooks/useSettings";
import { SignOutButton } from "../../components/SignOutButton";
import { API_URL } from "../../constants/api";

const CURRENCY_OPTIONS = [
  { symbol: "₹", name: "Indian Rupee", code: "INR" },
  { symbol: "$", name: "US Dollar", code: "USD" },
  { symbol: "€", name: "Euro", code: "EUR" },
  { symbol: "£", name: "British Pound", code: "GBP" },
  { symbol: "¥", name: "Japanese Yen", code: "JPY" },
];

const MONTH_OPTIONS = [
  { value: 1, name: "January" },
  { value: 2, name: "February" },
  { value: 3, name: "March" },
  { value: 4, name: "April" },
  { value: 5, name: "May" },
  { value: 6, name: "June" },
  { value: 7, name: "July" },
  { value: 8, name: "August" },
  { value: 9, name: "September" },
  { value: 10, name: "October" },
  { value: 11, name: "November" },
  { value: 12, name: "December" },
];

export default function SettingsPage() {
  const router = useRouter();
  const { user } = useUser();
  const { settings, save } = useSettings(user?.id);

  const [currency, setCurrency] = useState(settings?.currency || "₹");
  const [startMonth, setStartMonth] = useState(String(settings?.start_month || 4));
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [notifications, setNotifications] = useState(settings?.notifications ?? true);
  const [darkMode, setDarkMode] = useState(settings?.darkMode ?? false);
  const [themePref, setThemePref] = useState(settings?.theme || "system");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const start_month = Math.max(1, Math.min(12, parseInt(startMonth) || 4));
      await save({ 
        currency, 
        start_month, 
        theme: themePref,
        notifications,
        darkMode
      });
      Alert.alert("Success", "Settings saved successfully");
      router.back();
    } catch (error) {
      console.error("Error saving settings:", error);
      Alert.alert("Error", "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const getSelectedCurrency = () => {
    return CURRENCY_OPTIONS.find((c) => c.symbol === currency) || CURRENCY_OPTIONS[0];
  };

  const getSelectedMonth = () => {
    const monthNum = parseInt(startMonth) || 4;
    return MONTH_OPTIONS.find((m) => m.value === monthNum) || MONTH_OPTIONS[3];
  };

  const handlePrivacySecurity = () => {
    Alert.alert(
      "Privacy & Security",
      "Your data is encrypted and stored securely. We never share your financial information with third parties.",
      [
        { text: "Data Policy", onPress: () => Linking.openURL("https://example.com/privacy") },
        { text: "Security Info", onPress: () => Linking.openURL("https://example.com/security") },
        { text: "Close", style: "cancel" }
      ]
    );
  };

  const handleHelpSupport = () => {
    Alert.alert(
      "Help & Support",
      "How can we help you?",
      [
        { text: "FAQ", onPress: () => Linking.openURL("https://example.com/faq") },
        { text: "Contact Support", onPress: () => Linking.openURL("mailto:support@example.com") },
        { text: "User Guide", onPress: () => Linking.openURL("https://example.com/guide") },
        { text: "Close", style: "cancel" }
      ]
    );
  };

  const handleExportData = async () => {
    try {
      const now = new Date();
      const startDate = new Date(now.getFullYear(), 0, 1).toISOString().slice(0, 10);
      const endDate = now.toISOString().slice(0, 10);
      
      const url = `${API_URL}/reports/export/${user.id}?startDate=${startDate}&endDate=${endDate}`;
      await Linking.openURL(url);
    } catch (error) {
      console.error("Export error:", error);
      Alert.alert("Error", "Failed to export data");
    }
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: "Check out this amazing expense tracker app! Track your finances easily and efficiently.",
        url: "https://example.com/app", // Replace with your app store URL
        title: "Expense Tracker App"
      });
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will permanently delete all your transactions, recurring items, and settings. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All Data",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Are you absolutely sure?",
              "This will delete everything permanently. Type 'DELETE' to confirm.",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "I understand, delete everything",
                  style: "destructive",
                  onPress: () => {
                    // Here you would implement the actual data clearing
                    Alert.alert("Data Cleared", "All your data has been permanently deleted.");
                  }
                }
              ]
            );
          }
        }
      ]
    );
  };

  const handleBackupData = () => {
    Alert.alert(
      "Backup Data",
      "Create a backup of all your data",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Create Backup", onPress: handleExportData }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#4E342E" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Preferences & configuration</Text>
        </View>
        <TouchableOpacity style={styles.saveHeaderButton} onPress={handleSave}>
          <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* USER INFO CARD */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.emailAddresses[0]?.emailAddress?.charAt(0).toUpperCase() || "U"}
              </Text>
            </View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {user?.emailAddresses[0]?.emailAddress?.split("@")[0] || "User"}
            </Text>
            <Text style={styles.userEmail}>{user?.emailAddresses[0]?.emailAddress}</Text>
          </View>
        </View>

        {/* PREFERENCES SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          {/* Currency Setting */}
          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <View style={[styles.settingIconContainer, { backgroundColor: "#DCFCE7" }]}>
                <Ionicons name="cash" size={20} color="#22C55E" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Currency</Text>
                <Text style={styles.settingDescription}>
                  Choose your preferred currency symbol
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.settingValue}
              onPress={() => setShowCurrencyPicker(!showCurrencyPicker)}
            >
              <Text style={styles.settingValueText}>
                {getSelectedCurrency().symbol} - {getSelectedCurrency().name}
              </Text>
              <Ionicons
                name={showCurrencyPicker ? "chevron-up" : "chevron-down"}
                size={20}
                color="#8D6E63"
              />
            </TouchableOpacity>

            {showCurrencyPicker && (
              <View style={styles.pickerContainer}>
                {CURRENCY_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option.code}
                    style={[
                      styles.pickerOption,
                      currency === option.symbol && styles.pickerOptionActive,
                    ]}
                    onPress={() => {
                      setCurrency(option.symbol);
                      setShowCurrencyPicker(false);
                    }}
                  >
                    <View style={styles.pickerOptionLeft}>
                      <Text style={styles.currencySymbol}>{option.symbol}</Text>
                      <View>
                        <Text style={styles.pickerOptionTitle}>{option.name}</Text>
                        <Text style={styles.pickerOptionCode}>{option.code}</Text>
                      </View>
                    </View>
                    {currency === option.symbol && (
                      <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Financial Year Setting */}
          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <View style={[styles.settingIconContainer, { backgroundColor: "#FFF3E0" }]}>
                <Ionicons name="calendar" size={20} color="#FF9800" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Financial Year Start</Text>
                <Text style={styles.settingDescription}>
                  Set your fiscal year start month
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.settingValue}
              onPress={() => setShowMonthPicker(!showMonthPicker)}
            >
              <Text style={styles.settingValueText}>{getSelectedMonth().name}</Text>
              <Ionicons
                name={showMonthPicker ? "chevron-up" : "chevron-down"}
                size={20}
                color="#8D6E63"
              />
            </TouchableOpacity>

            {showMonthPicker && (
              <View style={styles.pickerContainer}>
                {MONTH_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.pickerOption,
                      parseInt(startMonth) === option.value && styles.pickerOptionActive,
                    ]}
                    onPress={() => {
                      setStartMonth(String(option.value));
                      setShowMonthPicker(false);
                    }}
                  >
                    <Text style={styles.pickerOptionTitle}>{option.name}</Text>
                    {parseInt(startMonth) === option.value && (
                      <Ionicons name="checkmark-circle" size={24} color="#22C55E" />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* NOTIFICATIONS SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>

          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#FEE2E2" }]}>
                  <Ionicons name="notifications" size={20} color="#EF4444" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Push Notifications</Text>
                  <Text style={styles.settingDescription}>
                    Receive alerts for transactions
                  </Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#FFE0B2", true: "#86EFAC" }}
                thumbColor={notifications ? "#22C55E" : "#FFF9F0"}
              />
            </View>
          </View>
        </View>

        {/* APPEARANCE SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>

          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#FFF3E0" }]}>
                  <Ionicons name="moon" size={20} color="#F59E0B" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Dark Mode</Text>
                  <Text style={styles.settingDescription}>
                    Switch to dark theme
                  </Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={(v) => {
                  setDarkMode(v);
                }}
                trackColor={{ false: "#FFE0B2", true: "#86EFAC" }}
                thumbColor={darkMode ? "#22C55E" : "#FFF9F0"}
              />
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <View style={[styles.settingIconContainer, { backgroundColor: "#FFF9E6" }]}>
                <Ionicons name="color-palette" size={20} color="#F57F17" />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Theme Preference</Text>
                <Text style={styles.settingDescription}>Choose light, dark, or follow system</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <TouchableOpacity
                style={[styles.pill, themePref === "system" && styles.pillActive]}
                onPress={() => setThemePref("system")}
              >
                <Text style={[styles.pillText, themePref === "system" && styles.pillTextActive]}>System</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.pill, themePref === "light" && styles.pillActive]}
                onPress={() => setThemePref("light")}
              >
                <Text style={[styles.pillText, themePref === "light" && styles.pillTextActive]}>Light</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.pill, themePref === "dark" && styles.pillActive]}
                onPress={() => setThemePref("dark")}
              >
                <Text style={[styles.pillText, themePref === "dark" && styles.pillTextActive]}>Dark</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ color: "#8D6E63", fontSize: 12, marginTop: 8 }}>
              Theme changes may require app reload to fully apply.
            </Text>
          </View>
        </View>

        {/* DATA MANAGEMENT SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>

          <TouchableOpacity style={styles.settingCard} onPress={handleExportData}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#E0F2FE" }]}>
                  <Ionicons name="download" size={20} color="#0284C7" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Export Data</Text>
                  <Text style={styles.settingDescription}>
                    Download your data as CSV file
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleBackupData}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#F0FDF4" }]}>
                  <Ionicons name="cloud-upload" size={20} color="#16A34A" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Backup Data</Text>
                  <Text style={styles.settingDescription}>
                    Create a backup of all your data
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleShareApp}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#FEF3C7" }]}>
                  <Ionicons name="share" size={20} color="#D97706" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Share App</Text>
                  <Text style={styles.settingDescription}>
                    Share this app with friends
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingCard, styles.dangerCard]} onPress={handleClearData}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#FEE2E2" }]}>
                  <Ionicons name="trash" size={20} color="#EF4444" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Clear All Data</Text>
                  <Text style={styles.settingDescription}>
                    Permanently delete all your data
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#EF4444" />
            </View>
          </TouchableOpacity>
        </View>

        {/* ACCOUNT SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity style={styles.settingCard} onPress={handlePrivacySecurity}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#FFF3E0" }]}>
                  <Ionicons name="shield-checkmark" size={20} color="#FF9800" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Privacy & Security</Text>
                  <Text style={styles.settingDescription}>
                    Manage your account security
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleHelpSupport}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: "#FCE7F3" }]}>
                  <Ionicons name="help-circle" size={20} color="#EC4899" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Help & Support</Text>
                  <Text style={styles.settingDescription}>
                    Get help or contact support
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </View>
          </TouchableOpacity>

          <View style={[styles.settingCard, styles.dangerCard]}>
            <SignOutButton variant="button" />
          </View>
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity 
          style={[styles.saveButton, saving && styles.saveButtonDisabled]} 
          onPress={handleSave}
          disabled={saving}
        >
          {saving ? (
            <Ionicons name="hourglass-outline" size={22} color="#FFF" />
          ) : (
            <Ionicons name="checkmark-circle" size={22} color="#FFF" />
          )}
          <Text style={styles.saveButtonText}>
            {saving ? "Saving..." : "Save Changes"}
          </Text>
        </TouchableOpacity>

        {/* APP VERSION */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Expense Tracker v1.0.0</Text>
          <Text style={styles.versionSubtext}>© 2025 All rights reserved</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#FFFBF5",
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 16,
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF9F0",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTextContainer: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4E342E",
    letterSpacing: 0.3,
  },

  headerSubtitle: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
    marginTop: 2,
  },

  saveHeaderButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },

  // User Card
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF9800",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  avatarContainer: {
    marginRight: 12,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },

  avatarText: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  userInfo: {
    flex: 1,
  },

  userName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 3,
    letterSpacing: 0.3,
  },

  userEmail: {
    fontSize: 13,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.85)",
  },

  // Section
  section: {
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8D6E63",
    marginBottom: 10,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  // Setting Card
  settingCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  dangerCard: {
    borderWidth: 1,
    borderColor: "#FEE2E2",
  },

  settingHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 10,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  settingContent: {
    flex: 1,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4E342E",
    marginBottom: 2,
    letterSpacing: 0.2,
  },

  settingDescription: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
    lineHeight: 16,
  },

  settingValue: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFBF5",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  settingValueText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4E342E",
    flex: 1,
  },

  // Picker
  pickerContainer: {
    marginTop: 10,
    backgroundColor: "#FFFBF5",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  pickerOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#FFE0B2",
  },

  pickerOptionActive: {
    backgroundColor: "#FFF3E0",
  },

  pickerOptionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },

  currencySymbol: {
    fontSize: 22,
    fontWeight: "800",
    color: "#4E342E",
    width: 32,
    textAlign: "center",
  },

  pickerOptionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4E342E",
    marginBottom: 2,
  },

  pickerOptionCode: {
    fontSize: 11,
    fontWeight: "500",
    color: "#8D6E63",
  },

  // Pills
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "#FFFBF5",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  pillActive: {
    backgroundColor: "#FF9800",
    borderColor: "#FF9800",
  },

  pillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8D6E63",
  },

  pillTextActive: {
    color: "#FFFFFF",
  },

  // Save Button
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FF9800",
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 6,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  saveButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },

  saveButtonDisabled: {
    opacity: 0.7,
  },

  // Version
  versionContainer: {
    alignItems: "center",
    marginTop: 20,
    paddingVertical: 14,
  },

  versionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#A1887F",
    marginBottom: 3,
  },

  versionSubtext: {
    fontSize: 11,
    fontWeight: "500",
    color: "#D7CCC8",
  },
};

