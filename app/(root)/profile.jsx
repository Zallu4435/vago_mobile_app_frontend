import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import PageLoader from "../../components/PageLoader";
import { useProfile } from "../../hooks/useProfile";

export default function ProfilePage() {
  const router = useRouter();
  const { user } = useUser();
  const { profile, loading, save } = useProfile(user?.id);

  const [name, setName] = useState(profile?.full_name || "");
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [isEditing, setIsEditing] = useState(false);
  const [nameError, setNameError] = useState("");
  const [avatarError, setAvatarError] = useState("");

  // Sync local form state when profile loads/changes
  useEffect(() => {
    setName(profile?.full_name || "");
    setAvatarUrl(profile?.avatar_url || "");
    setBio(profile?.bio || "");
  }, [profile]);

  if (loading && !profile) {
    return <PageLoader message="Loading profile..." />;
  }

  const validateAvatarUrl = (url) => {
    if (!url || !url.trim()) return true;
    const pattern = /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif|svg)$/i;
    return pattern.test(url.trim());
  };

  const validateForm = () => {
    let hasError = false;
    if (!name.trim()) {
      setNameError("Full name is required");
      hasError = true;
    } else {
      setNameError("");
    }
    if (avatarUrl && !validateAvatarUrl(avatarUrl)) {
      setAvatarError("Must be a valid image URL ending with .jpg, .jpeg, .png, .webp, .gif, or .svg");
      hasError = true;
    } else {
      setAvatarError("");
    }
    return !hasError;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    await save({ full_name: name, avatar_url: avatarUrl });
    setIsEditing(false);
    Alert.alert("Success", "Profile updated successfully");
  };

  const handleCancel = () => {
    setName(profile?.full_name || "");
    setAvatarUrl(profile?.avatar_url || "");
    setBio(profile?.bio || "");
    setIsEditing(false);
  };

  const getInitials = () => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return user?.emailAddresses[0]?.emailAddress?.charAt(0).toUpperCase() || "U";
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#4E342E" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Profile</Text>
          <Text style={styles.headerSubtitle}>Manage your information</Text>
        </View>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Ionicons
            name={isEditing ? "close-circle" : "create"}
            size={24}
            color={isEditing ? "#EF4444" : "#FF9800"}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* PROFILE HEADER CARD */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.avatarSection}>
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{getInitials()}</Text>
              </View>
            )}
            {isEditing && (
              <TouchableOpacity style={styles.avatarEditButton}>
                <Ionicons name="camera" size={20} color="#FFF" />
              </TouchableOpacity>
            )}
          </View>

          {!isEditing ? (
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{name || "No name set"}</Text>
              <Text style={styles.profileEmail}>
                {user?.emailAddresses[0]?.emailAddress}
              </Text>
              {bio && <Text style={styles.profileBio}>{bio}</Text>}
            </View>
          ) : null}
        </View>

        {/* STATS CARDS */}
        {!isEditing && (
          <View style={styles.statsSection}>
            <View style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <Ionicons name="receipt" size={24} color="#FF9800" />
              </View>
              <Text style={styles.statValue}>142</Text>
              <Text style={styles.statLabel}>Transactions</Text>
            </View>

            <View style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: "#DCFCE7" }]}>
                <Ionicons name="trending-up" size={24} color="#22C55E" />
              </View>
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statLabel}>This Month</Text>
            </View>

            <View style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: "#FFF3E0" }]}>
                <Ionicons name="repeat" size={24} color="#F59E0B" />
              </View>
              <Text style={styles.statValue}>8</Text>
              <Text style={styles.statLabel}>Recurring</Text>
            </View>
          </View>
        )}

        {/* EDIT FORM */}
        {isEditing ? (
          <View style={styles.editSection}>
            <View style={styles.formCard}>
              <Text style={styles.sectionTitle}>Personal Information</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="person-outline" size={20} color="#8D6E63" />
                  <TextInput
                    value={name}
                    onChangeText={(text) => {
                      setName(text);
                      if (nameError) setNameError("");
                    }}
                    onBlur={() => {
                      if (!name.trim()) setNameError("Full name is required");
                      else setNameError("");
                    }}
                    placeholder="Enter your name"
                    placeholderTextColor="#A1887F"
                    style={styles.input}
                  />
                </View>
                {nameError ? (
                  <Text style={{ color: "#EF4444", marginTop: 4, marginLeft: 4, fontSize: 12 }}>{nameError}</Text>
                ) : null}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                <View style={[styles.inputContainer, styles.inputDisabled]}>
                  <Ionicons name="mail-outline" size={20} color="#A1887F" />
                  <TextInput
                    value={user?.emailAddresses[0]?.emailAddress}
                    editable={false}
                    style={[styles.input, styles.inputTextDisabled]}
                  />
                  <Ionicons name="lock-closed" size={16} color="#A1887F" />
                </View>
                <Text style={styles.inputHint}>Email cannot be changed</Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Bio</Text>
                <View style={[styles.inputContainer, styles.textAreaContainer]}>
                  <Ionicons
                    name="document-text-outline"
                    size={20}
                    color="#8D6E63"
                    style={styles.textAreaIcon}
                  />
                  <TextInput
                    value={bio}
                    onChangeText={setBio}
                    placeholder="Tell us about yourself..."
                    placeholderTextColor="#A1887F"
                    style={[styles.input, styles.textArea]}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Avatar URL</Text>
                <View style={styles.inputContainer}>
                  <Ionicons name="image-outline" size={20} color="#8D6E63" />
                  <TextInput
                    value={avatarUrl}
                    onChangeText={(text) => {
                      setAvatarUrl(text);
                      if (avatarError) setAvatarError("");
                    }}
                    onBlur={() => {
                      if (avatarUrl && !validateAvatarUrl(avatarUrl)) setAvatarError("Must be a valid image URL ending with .jpg, .jpeg, .png, .webp, .gif, or .svg");
                      else setAvatarError("");
                    }}
                    placeholder="https://example.com/avatar.jpg"
                    placeholderTextColor="#A1887F"
                    style={styles.input}
                    autoCapitalize="none"
                    keyboardType="url"
                  />
                </View>
                {avatarError ? (
                  <Text style={{ color: "#EF4444", marginTop: 4, marginLeft: 4, fontSize: 12 }}>{avatarError}</Text>
                ) : null}
                <Text style={styles.inputHint}>Paste a valid image URL</Text>
              </View>
            </View>

            {/* ACTION BUTTONS */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Ionicons name="close-circle-outline" size={20} color="#8D6E63" />
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Ionicons name="checkmark-circle" size={20} color="#FFF" />
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* ACCOUNT INFO */
          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>Account Information</Text>

            <View style={styles.infoCard}>
              <View style={styles.infoItem}>
                <View style={styles.infoLeft}>
                  <View style={styles.infoIconContainer}>
                    <Ionicons name="mail" size={18} color="#FF9800" />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>
                      {user?.emailAddresses[0]?.emailAddress}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.infoDivider} />

              <View style={styles.infoItem}>
                <View style={styles.infoLeft}>
                  <View style={[styles.infoIconContainer, { backgroundColor: "#DCFCE7" }]}>
                    <Ionicons name="calendar" size={18} color="#22C55E" />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Member Since</Text>
                    <Text style={styles.infoValue}>
                      {new Date(user?.createdAt || Date.now()).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.infoDivider} />

              <View style={styles.infoItem}>
                <View style={styles.infoLeft}>
                  <View style={[styles.infoIconContainer, { backgroundColor: "#FEE2E2" }]}>
                    <Ionicons name="shield-checkmark" size={18} color="#EF4444" />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Account Status</Text>
                    <View style={styles.statusBadge}>
                      <View style={styles.statusDot} />
                      <Text style={styles.statusText}>Active</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* QUICK ACTIONS */}
        {!isEditing && (
          <View style={styles.actionsSection}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>

            <TouchableOpacity style={styles.actionCard}>
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconContainer, { backgroundColor: "#FFF3E0" }]}>
                  <Ionicons name="download" size={20} color="#FF9800" />
                </View>
                <Text style={styles.actionText}>Export Data</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconContainer, { backgroundColor: "#FCE7F3" }]}>
                  <Ionicons name="share-social" size={20} color="#EC4899" />
                </View>
                <Text style={styles.actionText}>Share Profile</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View style={styles.actionLeft}>
                <View style={[styles.actionIconContainer, { backgroundColor: "#FFF9E6" }]}>
                  <Ionicons name="settings" size={20} color="#F57F17" />
                </View>
                <Text style={styles.actionText}>Privacy Settings</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A1887F" />
            </TouchableOpacity>
          </View>
        )}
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

  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFF3E0",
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

  // Profile Header Card
  profileHeaderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  avatarSection: {
    position: "relative",
    marginBottom: 14,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#FFE0B2",
  },

  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FF9800",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFE0B2",
  },

  avatarText: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  avatarEditButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FF9800",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },

  profileInfo: {
    alignItems: "center",
    width: "100%",
  },

  profileName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4E342E",
    marginBottom: 5,
    letterSpacing: 0.3,
  },

  profileEmail: {
    fontSize: 13,
    fontWeight: "500",
    color: "#8D6E63",
    marginBottom: 10,
  },

  profileBio: {
    fontSize: 13,
    fontWeight: "500",
    color: "#6D4C41",
    textAlign: "center",
    lineHeight: 18,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#FFE0B2",
    width: "100%",
  },

  // Stats Section
  statsSection: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  statIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#4E342E",
    marginBottom: 3,
    letterSpacing: 0.2,
  },

  statLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
    textAlign: "center",
  },

  // Section Title
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8D6E63",
    marginBottom: 10,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  // Edit Section
  editSection: {
    marginBottom: 16,
  },

  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  inputGroup: {
    marginBottom: 16,
  },

  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6D4C41",
    marginBottom: 6,
    letterSpacing: 0.2,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFBF5",
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
    marginLeft: 8,
  },

  inputDisabled: {
    backgroundColor: "#FFF9F0",
  },

  inputTextDisabled: {
    color: "#A1887F",
  },

  inputHint: {
    fontSize: 11,
    fontWeight: "500",
    color: "#A1887F",
    marginTop: 5,
    marginLeft: 4,
  },

  textAreaContainer: {
    height: 90,
    alignItems: "flex-start",
    paddingVertical: 12,
  },

  textAreaIcon: {
    alignSelf: "flex-start",
    marginTop: 2,
  },

  textArea: {
    height: 66,
    textAlignVertical: "top",
  },

  // Action Buttons
  actionButtons: {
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
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
  },

  cancelButtonText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8D6E63",
    letterSpacing: 0.2,
  },

  saveButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#FF9800",
    paddingVertical: 14,
    borderRadius: 16,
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
    letterSpacing: 0.2,
  },

  // Info Section
  infoSection: {
    marginBottom: 16,
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  infoItem: {
    paddingVertical: 10,
  },

  infoLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#8D6E63",
    marginBottom: 3,
    letterSpacing: 0.2,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4E342E",
  },

  infoDivider: {
    height: 1,
    backgroundColor: "#FFE0B2",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: "#22C55E",
  },

  statusText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#22C55E",
  },

  // Actions Section
  actionsSection: {
    marginBottom: 16,
  },

  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: "#FFF3E0",
  },

  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  actionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4E342E",
    letterSpacing: 0.2,
  },
};

