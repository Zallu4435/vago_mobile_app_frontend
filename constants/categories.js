import { COLORS } from "./colors";

export const CATEGORY_CONFIG = {
    "Food & Drinks": { icon: "fast-food", color: COLORS.warning },
    Shopping: { icon: "cart", color: COLORS.shopping },
    Transportation: { icon: "car", color: COLORS.transportation },
    Entertainment: { icon: "film", color: COLORS.entertainment },
    Bills: { icon: "receipt", color: COLORS.error },
    Income: { icon: "cash", color: COLORS.success },
    Salary: { icon: "wallet", color: COLORS.salary },
    Utilities: { icon: "flash", color: COLORS.utilities },
    Rent: { icon: "home", color: COLORS.primary },
    Subscription: { icon: "repeat", color: COLORS.secondary },
    Other: { icon: "ellipsis-horizontal", color: COLORS.textSecondary },
};

export const CATEGORY_ICONS = Object.keys(CATEGORY_CONFIG).reduce((acc, key) => {
    acc[key] = CATEGORY_CONFIG[key].icon;
    return acc;
}, {});

export const CATEGORY_COLORS = Object.keys(CATEGORY_CONFIG).reduce((acc, key) => {
    acc[key] = CATEGORY_CONFIG[key].color;
    return acc;
}, { default: COLORS.textSecondary });

export const INITIAL_CATEGORIES = [
    { id: "food", name: "Food & Drinks", icon: "fast-food", color: COLORS.warning },
    { id: "shopping", name: "Shopping", icon: "cart", color: COLORS.shopping },
    { id: "transportation", name: "Transportation", icon: "car", color: COLORS.transportation },
    { id: "entertainment", name: "Entertainment", icon: "film", color: COLORS.entertainment },
    { id: "bills", name: "Bills", icon: "receipt", color: COLORS.error },
    { id: "income", name: "Income", icon: "cash", color: COLORS.success }, // Green
    { id: "other", name: "Other", icon: "ellipsis-horizontal", color: COLORS.textSecondary },
];

