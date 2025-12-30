import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, FONTS, LINE_HEIGHTS } from '../constants/theme';
import { getProducts } from '../services/productService';
import ProductCard from './ProductCard';

export default function CategorySection({ categories, onProductPress, onExploreAll }) {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleCategoryPress = async (category) => {
        if (selectedCategory?.id === category.id) {
            // Collapse if same category clicked
            setSelectedCategory(null);
            setProducts([]);
        } else {
            // Expand and fetch products
            setSelectedCategory(category);
            setLoading(true);
            try {
                const { data } = await getProducts(category.id);
                setProducts(data || []);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Browse by category</Text>
                <Text style={styles.subtitle}>Curated selections for clean eating</Text>
            </View>

            {/* Main Categories */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesScroll}
            >
                {categories.map((category) => (
                    <TouchableOpacity
                        key={category.id}
                        style={[
                            styles.categoryCard,
                            selectedCategory?.id === category.id && styles.categoryCardActive
                        ]}
                        onPress={() => handleCategoryPress(category)}
                    >
                        <View style={[
                            styles.categoryIcon,
                            selectedCategory?.id === category.id && styles.categoryIconActive
                        ]}>
                            <Text style={styles.iconText}>{category.icon}</Text>
                        </View>
                        <Text style={[
                            styles.categoryName,
                            selectedCategory?.id === category.id && styles.categoryNameActive
                        ]} numberOfLines={2}>
                            {category.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Products Section */}
            {selectedCategory && (
                <View style={styles.productsSection}>
                    <View style={styles.productsHeader}>
                        <Text style={styles.productsTitle}>{selectedCategory.name}</Text>
                        <TouchableOpacity onPress={() => onExploreAll(selectedCategory)}>
                            <Text style={styles.exploreAll}>View all →</Text>
                        </TouchableOpacity>
                    </View>

                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={COLORS.oliveGreen} />
                        </View>
                    ) : (
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.productsScroll}
                        >
                            {products.slice(0, 6).map((product) => (
                                <View key={product.id} style={styles.productCardWrapper}>
                                    <ProductCard
                                        product={product}
                                        onPress={onProductPress}
                                    />
                                </View>
                            ))}
                        </ScrollView>
                    )}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: SPACING.xl,
        marginBottom: SPACING.lg,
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
        fontFamily: FONTS.serifBold,
        lineHeight: FONT_SIZES.xl * LINE_HEIGHTS.tight,
    },
    subtitle: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        fontFamily: FONTS.sansSerif,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.relaxed,
    },
    categoriesScroll: {
        paddingHorizontal: SPACING.md,
        gap: SPACING.md,
    },
    categoryCard: {
        width: 100,
        alignItems: 'center',
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.sm,
        borderRadius: BORDER_RADIUS.md,
        backgroundColor: COLORS.cardBackground,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    categoryCardActive: {
        backgroundColor: COLORS.softSand,
        borderColor: COLORS.oliveGreen,
    },
    categoryIcon: {
        width: 56,
        height: 56,
        borderRadius: BORDER_RADIUS.sm,
        backgroundColor: COLORS.softSand,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.sm,
    },
    categoryIconActive: {
        backgroundColor: COLORS.oliveGreen,
    },
    iconText: {
        fontSize: 28,
    },
    categoryName: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        textAlign: 'center',
        fontFamily: FONTS.sansSerifSemiBold,
    },
    categoryNameActive: {
        color: COLORS.oliveGreen,
    },
    productsSection: {
        marginTop: SPACING.xl,
    },
    productsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        marginBottom: SPACING.md,
    },
    productsTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        fontFamily: FONTS.serifSemiBold,
    },
    exploreAll: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.oliveGreen,
        fontWeight: '600',
        fontFamily: FONTS.sansSerifSemiBold,
    },
    loadingContainer: {
        paddingVertical: SPACING.xxl,
        alignItems: 'center',
    },
    productsScroll: {
        paddingHorizontal: SPACING.md,
        gap: SPACING.md,
    },
    productCardWrapper: {
        width: 160,
    },
});
