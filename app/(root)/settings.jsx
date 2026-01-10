import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Linking,
  Share,
} from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useState, useEffect } from "react";
import { useSettings } from "../../hooks/useSettings";
import { SignOutButton } from "../../components/SignOutButton";
import { API_URL } from "../../constants/api";
import { styles } from "@/assets/styles/settings.styles";


import {
  CURRENCY_OPTIONS,
  MONTH_OPTIONS,
  SETTINGS_URLS,
  SETTINGS_CONTACT,
  SETTINGS_APP_INFO,
  SETTINGS_MESSAGES
} from "../../constants/app";
import { getDateRangeStart, getDateRangeEnd } from "../../lib/utils";
import { COLORS } from "../../constants/colors";

export default function SettingsPage() {
  const router = useRouter();
  const { user } = useUser();
  const { settings, save } = useSettings(user?.id);

  const [currency, setCurrency] = useState(settings?.currency || "₹");
  const [startMonth, setStartMonth] = useState(String(settings?.startMonth || 4));
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [notifications, setNotifications] = useState(settings?.notifications ?? true);
  const [darkMode, setDarkMode] = useState(settings?.darkMode ?? false);
  const [themePref, setThemePref] = useState(settings?.theme || "system");
  const [saving, setSaving] = useState(false);

  // Sync local state when settings are loaded
  useEffect(() => {
    if (settings) {
      setCurrency(settings.currency || "₹");
      setStartMonth(String(settings.startMonth || 4));
      setNotifications(settings.notifications ?? true);
      setDarkMode(settings.darkMode ?? false);
      setThemePref(settings.theme || "system");
    }
  }, [settings]);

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
      Alert.alert("Success", SETTINGS_MESSAGES.saveSuccess);
      router.back();
    } catch (error) {
      console.error("Error saving settings:", error);
      Alert.alert("Error", SETTINGS_MESSAGES.saveError);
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
      SETTINGS_MESSAGES.privacyTitle,
      SETTINGS_MESSAGES.privacyMessage,
      [
        { text: "Data Policy", onPress: () => Linking.openURL(SETTINGS_URLS.privacy) },
        { text: "Security Info", onPress: () => Linking.openURL(SETTINGS_URLS.security) },
        { text: "Close", style: "cancel" }
      ]
    );
  };

  const handleHelpSupport = () => {
    Alert.alert(
      SETTINGS_MESSAGES.helpTitle,
      SETTINGS_MESSAGES.helpMessage,
      [
        { text: "FAQ", onPress: () => Linking.openURL(SETTINGS_URLS.faq) },
        { text: "Contact Support", onPress: () => Linking.openURL(`mailto:${SETTINGS_CONTACT.supportEmail}`) },
        { text: "User Guide", onPress: () => Linking.openURL(SETTINGS_URLS.guide) },
        { text: "Close", style: "cancel" }
      ]
    );
  };

  const handleExportData = async () => {
    try {
      const startDate = getDateRangeStart("year");
      const endDate = getDateRangeEnd("year");

      const url = `${API_URL}/reports/export/${user.id}?startDate=${startDate}&endDate=${endDate}`;
      await Linking.openURL(url);
    } catch (error) {
      console.error("Export error:", error);
      Alert.alert("Error", SETTINGS_MESSAGES.exportError);
    }
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: SETTINGS_APP_INFO.shareMessage,
        url: SETTINGS_URLS.appStore,
        title: SETTINGS_APP_INFO.name
      });
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const handleClearData = () => {
    Alert.alert(
      SETTINGS_MESSAGES.clearDataTitle,
      SETTINGS_MESSAGES.clearDataMessage,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear All Data",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              SETTINGS_MESSAGES.clearDataConfirmTitle,
              SETTINGS_MESSAGES.clearDataConfirmMessage,
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "I understand, delete everything",
                  style: "destructive",
                  onPress: () => {
                    // Here you would implement the actual data clearing
                    Alert.alert("Data Cleared", SETTINGS_MESSAGES.dataCleared);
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
      SETTINGS_MESSAGES.backupTitle,
      SETTINGS_MESSAGES.backupMessage,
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
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Preferences & configuration</Text>
        </View>
        <TouchableOpacity style={styles.saveHeaderButton} onPress={handleSave}>
          <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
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
              <View style={[styles.settingIconContainer, { backgroundColor: COLORS.successBg }]}>
                <Ionicons name="cash" size={20} color={COLORS.success} />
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
                color={COLORS.textSecondary}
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
                      <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Financial Year Setting */}
          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <View style={[styles.settingIconContainer, { backgroundColor: COLORS.primaryFaint }]}>
                <Ionicons name="calendar" size={20} color={COLORS.primary} />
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
                color={COLORS.textSecondary}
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
                      <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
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
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.errorBg }]}>
                  <Ionicons name="notifications" size={20} color={COLORS.error} />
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
                trackColor={{ false: COLORS.inputBorder, true: COLORS.successLight }}
                thumbColor={notifications ? COLORS.success : COLORS.white}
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
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.primaryFaint }]}>
                  <Ionicons name="moon" size={20} color={COLORS.warning} />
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
                trackColor={{ false: COLORS.inputBorder, true: COLORS.successLight }}
                thumbColor={darkMode ? COLORS.success : COLORS.white}
              />
            </View>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <View style={[styles.settingIconContainer, { backgroundColor: COLORS.warningBg }]}>
                <Ionicons name="color-palette" size={20} color={COLORS.warningText} />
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
            <Text style={{ color: COLORS.textSecondary, fontSize: 12, marginTop: 8 }}>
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
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.infoBg }]}>
                  <Ionicons name="download" size={20} color={COLORS.info} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Export Data</Text>
                  <Text style={styles.settingDescription}>
                    Download your data as CSV file
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleBackupData}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.successBg }]}>
                  <Ionicons name="cloud-upload" size={20} color={COLORS.success} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Backup Data</Text>
                  <Text style={styles.settingDescription}>
                    Create a backup of all your data
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleShareApp}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.warningBg }]}>
                  <Ionicons name="share" size={20} color={COLORS.warningText} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Share App</Text>
                  <Text style={styles.settingDescription}>
                    Share this app with friends
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingCard, styles.dangerCard]} onPress={handleClearData}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.errorBg }]}>
                  <Ionicons name="trash" size={20} color={COLORS.error} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Clear All Data</Text>
                  <Text style={styles.settingDescription}>
                    Permanently delete all your data
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.error} />
            </View>
          </TouchableOpacity>
        </View>

        {/* ACCOUNT SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity style={styles.settingCard} onPress={handlePrivacySecurity}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.primaryFaint }]}>
                  <Ionicons name="shield-checkmark" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Privacy & Security</Text>
                  <Text style={styles.settingDescription}>
                    Manage your account security
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingCard} onPress={handleHelpSupport}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIconContainer, { backgroundColor: COLORS.secondaryBg }]}>
                  <Ionicons name="help-circle" size={20} color={COLORS.secondary} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Help & Support</Text>
                  <Text style={styles.settingDescription}>
                    Get help or contact support
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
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
            <Ionicons name="hourglass-outline" size={22} color={COLORS.white} />
          ) : (
            <Ionicons name="checkmark-circle" size={22} color={COLORS.white} />
          )}
          <Text style={styles.saveButtonText}>
            {saving ? "Saving..." : "Save Changes"}
          </Text>
        </TouchableOpacity>

        {/* APP VERSION */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>{SETTINGS_APP_INFO.name} v{SETTINGS_APP_INFO.version}</Text>
          <Text style={styles.versionSubtext}>{SETTINGS_APP_INFO.copyright}</Text>
        </View>
      </ScrollView>
    </View>
  );
}



