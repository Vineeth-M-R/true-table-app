// The True Table Brand Theme
// Based on brand guidelines v1.0

export const COLORS = {
    // Primary Colors
    deepCharcoal: '#1F1F1F',      // Primary text
    warmOffWhite: '#FAF9F6',      // Backgrounds

    // Secondary Colors
    oliveGreen: '#6B7C59',        // Trust, nature, accents
    softSand: '#E6DFC8',          // Cards, sections

    // Accent (use sparingly < 10%)
    mutedTerracotta: '#C06B4E',

    // Semantic Colors
    textPrimary: '#1F1F1F',
    textSecondary: '#6B7C59',
    textMuted: '#8B8B8B',

    background: '#FAF9F6',
    backgroundSecondary: '#FFFFFF',
    backgroundMuted: '#F5F5F0',

    cardBackground: '#FFFFFF',
    border: '#E6DFC8',

    // Functional
    primary: '#6B7C59',           // Olive green for CTAs
    primaryLight: '#E8EBE5',
    primaryDark: '#5A6B4A',

    success: '#6B7C59',
    successLight: '#E8EBE5',
    error: '#C06B4E',

    white: '#FFFFFF',
    black: '#1F1F1F',
};

// 8pt spacing system
export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
};

// Typography - Generous, readable sizes
export const FONT_SIZES = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 40,
};

// Font families
export const FONTS = {
    serif: 'PlayfairDisplay_700Bold',
    serifRegular: 'PlayfairDisplay_400Regular',
    serifSemiBold: 'PlayfairDisplay_600SemiBold',
    serifBold: 'PlayfairDisplay_700Bold',

    sansSerif: 'Inter_400Regular',
    sansSerifMedium: 'Inter_500Medium',
    sansSerifSemiBold: 'Inter_600SemiBold',
    sansSerifBold: 'Inter_700Bold',

    // Weights
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
};

// Line heights - generous for readability
export const LINE_HEIGHTS = {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.6,
    loose: 1.8,
};

// Border radius - soft, not too round
export const BORDER_RADIUS = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    round: 999,
};

// Shadows - subtle, soft
export const SHADOWS = {
    none: {
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
    },
    sm: {
        shadowColor: COLORS.deepCharcoal,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 2,
    },
    md: {
        shadowColor: COLORS.deepCharcoal,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    lg: {
        shadowColor: COLORS.deepCharcoal,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 8,
    },
};
