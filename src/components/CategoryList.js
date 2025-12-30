import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

export default function CategoryList({ categories, selectedCategory, onSelectCategory }) {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* All Products Option */}
                <TouchableOpacity
                    style={[
                        styles.categoryChip,
                        !selectedCategory && styles.categoryChipActive
                    ]}
                    onPress={() => onSelectCategory(null)}
                >
                    <Text style={[
                        styles.categoryText,
                        !selectedCategory && styles.categoryTextActive
                    ]}>
                        All
                    </Text>
                </TouchableOpacity>

                {/* Category Chips */}
                {categories.map((category) => (
                    <TouchableOpacity
                        key={category.id}
                        style={[
                            styles.categoryChip,
                            selectedCategory === category.id && styles.categoryChipActive
                        ]}
                        onPress={() => onSelectCategory(category.id)}
                    >
                        <Text style={styles.categoryIcon}>{category.icon}</Text>
                        <Text style={[
                            styles.categoryText,
                            selectedCategory === category.id && styles.categoryTextActive
                        ]}>
                            {category.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.md,
    },
    scrollContent: {
        paddingHorizontal: SPACING.md,
        gap: SPACING.sm,
    },
    categoryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: BORDER_RADIUS.round,
        backgroundColor: COLORS.backgroundSecondary,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    categoryChipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primaryDark,
    },
    categoryIcon: {
        fontSize: FONT_SIZES.md,
        marginRight: 6,
    },
    categoryText: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    categoryTextActive: {
        color: COLORS.white,
    },
});
