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
import { COLORS } from "../../constants/colors";
import { useProfile } from "../../hooks/useProfile";
import { styles } from "../../assets/styles/profile.styles";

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
          <Ionicons name="arrow-back" size={24} color={COLORS.textPrimary} />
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
            color={isEditing ? COLORS.error : COLORS.primary}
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

