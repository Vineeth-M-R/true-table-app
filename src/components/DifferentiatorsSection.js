import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, LINE_HEIGHTS, FONTS } from '../constants/theme';

const DIFFERENTIATORS = [
    {
        id: 1,
        icon: '🔍',
        title: 'Curated for trust',
        description: 'Every brand is researched and vetted for quality and transparency',
    },
    {
        id: 2,
        icon: '📋',
        title: 'Minimal ingredients',
        description: 'No hidden additives, preservatives, or unnecessary processing',
    },
    {
        id: 3,
        icon: '🌾',
        title: 'Traditional methods',
        description: 'Products made using time-tested, authentic processes',
    },
    {
        id: 4,
        icon: '💬',
        title: 'Clear information',
        description: 'Honest labeling with no confusing jargon or marketing speak',
    },
];

export default function DifferentiatorsSection() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Why The True Table?</Text>
                <Text style={styles.subtitle}>
                    We curate, so you don't have to research
                </Text>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.cardsScroll}
            >
                {DIFFERENTIATORS.map((item) => (
                    <View key={item.id} style={styles.card}>
                        <View style={styles.iconContainer}>
                            <Text style={styles.icon}>{item.icon}</Text>
                        </View>
                        <Text style={styles.cardTitle}>{item.title}</Text>
                        <Text style={styles.cardDescription}>{item.description}</Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: SPACING.xl,
        marginBottom: SPACING.xl,
    },
    header: {
        paddingHorizontal: SPACING.md,
        marginBottom: SPACING.lg,
    },
    title: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
        marginBottom: SPACING.xs,
        lineHeight: FONT_SIZES.xl * LINE_HEIGHTS.tight,
        fontFamily: FONTS.serifBold,
    },
    subtitle: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.relaxed,
        fontFamily: FONTS.sansSerif,
    },
    cardsScroll: {
        paddingHorizontal: SPACING.md,
        gap: SPACING.md,
    },
    card: {
        width: 220,
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: BORDER_RADIUS.sm,
        backgroundColor: COLORS.softSand,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.md,
    },
    icon: {
        fontSize: 24,
    },
    cardTitle: {
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginBottom: SPACING.sm,
        lineHeight: FONT_SIZES.md * LINE_HEIGHTS.normal,
    },
    cardDescription: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.relaxed,
    },
});
