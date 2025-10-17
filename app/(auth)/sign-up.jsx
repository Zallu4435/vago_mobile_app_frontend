import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded) return;

    // Validation
    if (!emailAddress.trim()) {
      setError("Please enter your email address");
      return;
    }
    if (!password || password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await signUp.create({
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err) {
      console.error(err);
      if (err.errors?.[0]?.code === "form_identifier_exists") {
        setError("This email is already registered. Please sign in.");
      } else if (err.errors?.[0]?.code === "form_password_pwned") {
        setError("This password is too common. Please use a stronger password.");
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;

    if (!code.trim() || code.length !== 6) {
      setError("Please enter the 6-digit verification code");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace("/");
      } else {
        console.error(JSON.stringify(signUpAttempt, null, 2));
        setError("Verification failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      if (err.errors?.[0]?.code === "form_code_incorrect") {
        setError("Incorrect code. Please check and try again.");
      } else {
        setError("Verification failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (pendingVerification) {
    return (
      <View style={styles.container}>
        <View style={styles.verificationContainer}>
          {/* Verification Header */}
          <View style={styles.headerSection}>
            <View style={styles.verificationIconContainer}>
              <Ionicons name="mail-unread" size={56} color="#FF9800" />
            </View>
            <Text style={styles.verificationTitle}>Check Your Email</Text>
            <Text style={styles.verificationSubtitle}>
              We've sent a 6-digit verification code to {emailAddress}
            </Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View style={styles.errorBox}>
              <View style={styles.errorContent}>
                <Ionicons name="alert-circle" size={18} color="#EF4444" />
                <Text style={styles.errorText}>{error}</Text>
              </View>
              <TouchableOpacity 
                onPress={() => setError("")}
                style={styles.errorClose}
              >
                <Ionicons name="close" size={18} color="#8D6E63" />
              </TouchableOpacity>
            </View>
          ) : null}

          {/* Verification Code Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Verification Code</Text>
            <View style={[styles.inputContainer, error && styles.inputContainerError]}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#8D6E63" />
              <TextInput
                style={styles.input}
                value={code}
                placeholder="Enter 6-digit code"
                placeholderTextColor="#A1887F"
                keyboardType="number-pad"
                maxLength={6}
                onChangeText={setCode}
                editable={!isLoading}
              />
            </View>
          </View>

          {/* Verify Button */}
          <TouchableOpacity 
            style={[styles.verifyButton, isLoading && styles.buttonDisabled]} 
            onPress={onVerifyPress}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.buttonText}>Verify Email</Text>
                <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>

          {/* Resend Code */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive the code?</Text>
            <TouchableOpacity onPress={onSignUpPress}>
              <Text style={styles.resendLink}>Resend Code</Text>
            </TouchableOpacity>
          </View>

          {/* Back to Sign Up */}
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => setPendingVerification(false)}
          >
            <Ionicons name="arrow-back" size={18} color="#FF9800" />
            <Text style={styles.backButtonText}>Back to Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAwareScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      enableOnAndroid={true}
      enableAutomaticScroll={true}
      extraScrollHeight={30}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>
        {/* Logo/Header */}
        <View style={styles.headerSection}>
          <View style={styles.logoContainer}>
            <Ionicons name="wallet" size={56} color="#FF9800" />
          </View>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Start tracking your expenses today</Text>
        </View>

        {/* Error Message */}
        {error ? (
          <View style={styles.errorBox}>
            <View style={styles.errorContent}>
              <Ionicons name="alert-circle" size={18} color="#EF4444" />
              <Text style={styles.errorText}>{error}</Text>
            </View>
            <TouchableOpacity 
              onPress={() => setError("")}
              style={styles.errorClose}
            >
              <Ionicons name="close" size={18} color="#8D6E63" />
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Form */}
        <View style={styles.formContainer}>
          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={[styles.inputContainer, error && styles.inputContainerError]}>
              <Ionicons name="mail-outline" size={20} color="#8D6E63" />
              <TextInput
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={emailAddress}
                placeholder="your.email@example.com"
                placeholderTextColor="#A1887F"
                onChangeText={setEmailAddress}
                editable={!isLoading}
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={[styles.inputContainer, error && styles.inputContainerError]}>
              <Ionicons name="lock-closed-outline" size={20} color="#8D6E63" />
              <TextInput
                style={styles.input}
                value={password}
                placeholder="At least 8 characters"
                placeholderTextColor="#A1887F"
                secureTextEntry={!showPassword}
                onChangeText={setPassword}
                editable={!isLoading}
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Ionicons 
                  name={showPassword ? "eye-outline" : "eye-off-outline"} 
                  size={20} 
                  color="#8D6E63" 
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.passwordHint}>
              Use 8 or more characters with a mix of letters, numbers & symbols
            </Text>
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity 
            style={[styles.signUpButton, isLoading && styles.buttonDisabled]} 
            onPress={onSignUpPress}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.signUpButtonText}>Create Account</Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>

          {/* Terms & Privacy */}
          <Text style={styles.termsText}>
            By signing up, you agree to our{" "}
            <Text style={styles.termsLink}>Terms of Service</Text> and{" "}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-google" size={24} color="#EA4335" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-apple" size={24} color="#4E342E" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-github" size={24} color="#4E342E" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = {
  scrollView: {
    flex: 1,
    backgroundColor: "#FFFBF5",
  },

  scrollContent: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 32,
    justifyContent: "center",
  },

  // Header Section
  headerSection: {
    alignItems: "center",
    marginBottom: 32,
  },

  logoContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 3,
    borderColor: "#FFE0B2",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#4E342E",
    marginBottom: 6,
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#8D6E63",
    textAlign: "center",
    lineHeight: 20,
  },

  // Verification Container
  verificationContainer: {
    flex: 1,
    justifyContent: "center",
  },

  verificationIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFF3E0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 3,
    borderColor: "#FFE0B2",
  },

  verificationTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#4E342E",
    marginBottom: 10,
    letterSpacing: -0.3,
    textAlign: "center",
  },

  verificationSubtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#8D6E63",
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 16,
  },

  // Error Box
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FEE2E2",
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },

  errorContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
  },

  errorText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#EF4444",
    flex: 1,
  },

  errorClose: {
    padding: 4,
  },

  // Form Container
  formContainer: {
    marginBottom: 28,
  },

  inputGroup: {
    marginBottom: 16,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6D4C41",
    marginBottom: 8,
    letterSpacing: 0.2,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },

  inputContainerError: {
    borderColor: "#FEE2E2",
    backgroundColor: "#FEF2F2",
  },

  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#4E342E",
    marginLeft: 10,
  },

  eyeButton: {
    padding: 4,
    marginLeft: 6,
  },

  passwordHint: {
    fontSize: 11,
    fontWeight: "500",
    color: "#A1887F",
    marginTop: 5,
    marginLeft: 4,
    lineHeight: 16,
  },

  // Sign Up Button
  signUpButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FF9800",
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 6,
    shadowColor: "#FF9800",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  signUpButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },

  // Terms Text
  termsText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#8D6E63",
    textAlign: "center",
    lineHeight: 18,
    marginTop: 14,
    paddingHorizontal: 16,
  },

  termsLink: {
    color: "#FF9800",
    fontWeight: "600",
  },

  // Verify Button
  verifyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#22C55E",
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 6,
    shadowColor: "#22C55E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },

  // Resend Container
  resendContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 20,
  },

  resendText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#8D6E63",
  },

  resendLink: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FF9800",
  },

  // Back Button
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 14,
    paddingVertical: 10,
  },

  backButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF9800",
  },

  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#FFE0B2",
  },

  dividerText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#A1887F",
    marginHorizontal: 14,
  },

  // Social Buttons
  socialButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },

  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FFE0B2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },

  // Footer
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 16,
  },

  footerText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#8D6E63",
  },

  linkText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FF9800",
    letterSpacing: 0.2,
  },
};
