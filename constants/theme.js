import { COLORS } from "./colors";

export const SHADOWS = {
    small: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    medium: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    large: {
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 4,
    },
};

export const LAYOUT = {
    card: {
        backgroundColor: COLORS.cardConfig,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },
    inputConfig: {
        height: 50,
        borderRadius: 12,
        paddingHorizontal: 14,
        backgroundColor: COLORS.inputBg,
        borderWidth: 1.5,
        borderColor: COLORS.inputBorder,
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
};
