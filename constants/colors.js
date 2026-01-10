export const COLORS = {
  primary: "#FF9800",       // Orange (Main Value)
  primaryDark: "#F57C00",   // Darker Orange
  primaryLight: "#FFE0B2",  // Light Orange (Borders/Accents)
  primaryFaint: "#FFF3E0",  // Very Light Orange (Icon Backgrounds)

  background: "#FFFBF5",    // Cream/Off-white (Page Background)
  cardConfig: "#FFFFFF",    // White (Card Background)

  textPrimary: "#4E342E",   // Dark Brown (Headings)
  textSecondary: "#8D6E63", // Light Brown (Subtitles/Labels)
  textMuted: "#BCAAA4",     // Muted Text

  success: "#22C55E",       // Green
  successLight: "#81C784",  // Medium Green (Switch Track)
  successBg: "#DCFCE7",
  error: "#EF4444",         // Red
  errorDark: "#DC2626",
  errorBg: "#FEE2E2",
  warning: "#F59E0B",       // Orange/Amber
  warningBg: "#FFFBEB",
  warningBorder: "#FCD34D",
  warningText: "#D97706",   // Darker Amber for text
  warningDark: "#78350F",   // Very dark amber for text

  info: "#0284C7",          // Blue
  infoDark: "#0369A1",
  infoBg: "#E0F2FE",
  secondary: "#EC4899",     // Pink
  secondaryBg: "#FCE7F3",

  white: "#FFFFFF",

  // Specific UI Elements
  inputBg: "#FFFBF5",
  inputBorder: "#FFE0B2",
  headerBorder: "#F3E5F5",

  // Category Colors
  shopping: "#EC4899",
  transportation: "#3B82F6",
  entertainment: "#8B5CF6",
  salary: "#10B981",
  utilities: "#06B6D4",
};

export const THEMES = {
  light: {
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.cardConfig,
    text: COLORS.textPrimary,
    textLight: COLORS.textSecondary,
    border: COLORS.inputBorder,
    error: COLORS.error,
  },
  dark: {
    primary: COLORS.primary,
    background: "#1A1A1A",
    card: "#2D2D2D",
    text: "#FFFFFF",
    textLight: "#B0B0B0",
    border: "#444444",
    error: COLORS.error,
  },
};
