import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, LINE_HEIGHTS, FONTS } from '../constants/theme';

export default function WelcomeBanner() {
    return (
        <ImageBackground
            source={require('../../assets/images/welcome-banner-bw.png')}
            style={styles.banner}
            imageStyle={styles.bannerImage}
        >
            <View style={styles.textContainer}>
                <Text style={styles.tagline}>Clean food. Zero confusion.</Text>
                <Text style={styles.title}>The True Table</Text>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    banner: {
        marginHorizontal: SPACING.md,
        marginTop: SPACING.lg,
        marginBottom: SPACING.xl,
        borderRadius: BORDER_RADIUS.md,
        overflow: 'hidden',
        minHeight: 160,
    },
    bannerImage: {
        borderRadius: BORDER_RADIUS.md,
    },
    textContainer: {
        padding: SPACING.xl,
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    tagline: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.oliveGreen,
        marginBottom: SPACING.xs,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
        fontWeight: '500',
        fontFamily: FONTS.sansSerifMedium,
    },
    title: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
        lineHeight: FONT_SIZES.xxl * LINE_HEIGHTS.tight,
        fontFamily: FONTS.serifBold,
    },
});
