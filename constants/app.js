export const CURRENCY_OPTIONS = [
    { symbol: "₹", name: "Indian Rupee", code: "INR" },
    { symbol: "$", name: "US Dollar", code: "USD" },
    { symbol: "€", name: "Euro", code: "EUR" },
    { symbol: "£", name: "British Pound", code: "GBP" },
    { symbol: "¥", name: "Japanese Yen", code: "JPY" },
];

export const MONTH_OPTIONS = [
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

export const REPORT_PERIOD_OPTIONS = [
    { key: "all", label: "All Time", icon: "calendar-outline" },
    { key: "currentMonth", label: "Current Month", icon: "calendar" },
    { key: "lastMonth", label: "Last Month", icon: "calendar" },
    { key: "3months", label: "Last 3 Months", icon: "calendar" },
    { key: "6months", label: "Last 6 Months", icon: "calendar" },
    { key: "year", label: "Last Year", icon: "calendar" },
    { key: "custom", label: "Custom Range", icon: "calendar-range" },
];

// Settings Page URLs and Constants
export const SETTINGS_URLS = {
    privacy: "https://example.com/privacy",
    security: "https://example.com/security",
    faq: "https://example.com/faq",
    guide: "https://example.com/guide",
    appStore: "https://example.com/app", // Replace with your actual app store URL
};

export const SETTINGS_CONTACT = {
    supportEmail: "support@example.com",
};

export const SETTINGS_APP_INFO = {
    name: "Expense Tracker",
    version: "1.0.0",
    copyright: "© 2025 All rights reserved",
    shareMessage: "Check out this amazing expense tracker app! Track your finances easily and efficiently.",
};

export const SETTINGS_MESSAGES = {
    privacyTitle: "Privacy & Security",
    privacyMessage: "Your data is encrypted and stored securely. We never share your financial information with third parties.",
    helpTitle: "Help & Support",
    helpMessage: "How can we help you?",
    clearDataTitle: "Clear All Data",
    clearDataMessage: "This will permanently delete all your transactions, recurring items, and settings. This action cannot be undone.",
    clearDataConfirmTitle: "Are you absolutely sure?",
    clearDataConfirmMessage: "This will delete everything permanently. Type 'DELETE' to confirm.",
    backupTitle: "Backup Data",
    backupMessage: "Create a backup of all your data",
    saveSuccess: "Settings saved successfully",
    saveError: "Failed to save settings",
    exportError: "Failed to export data",
    dataCleared: "All your data has been permanently deleted.",
};
