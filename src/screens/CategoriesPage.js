import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Dimensions
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, FONTS, LINE_HEIGHTS } from '../constants/theme';
import { getCategories, getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';

import { useNavigationStore } from '../store/navigationStore';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = 100;

export default function CategoriesPage({ navigation }) {
    const [categories, setCategories] = useState([]);
    const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
    const [productsByCategory, setProductsByCategory] = useState({});
    const [loading, setLoading] = useState(true);

    const scrollViewRef = useRef(null);
    const categoryRefs = useRef({});

    const selectedCategoryId = useNavigationStore(state => state.selectedCategoryId);
    const clearSelectedCategoryId = useNavigationStore(state => state.clearSelectedCategoryId);

    useEffect(() => {
        fetchData();
    }, []);

    // Handle category selection from navigation store
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            if (selectedCategoryId && categories.length > 0) {
                const index = categories.findIndex(cat => cat.id === selectedCategoryId);
                if (index !== -1) {
                    setSelectedCategoryIndex(index);
                    // Scroll to the category after a short delay
                    setTimeout(() => {
                        handleCategoryPress(index);
                        // Clear the selected category from store
                        clearSelectedCategoryId();
                    }, 300);
                }
            }
        });

        return unsubscribe;
    }, [navigation, selectedCategoryId, categories]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const { data: categoriesData } = await getCategories();
            setCategories(categoriesData || []);

            // Fetch products for all categories
            const productsData = {};
            for (const category of categoriesData || []) {
                const { data } = await getProducts(category.id);
                productsData[category.id] = data || [];
            }
            setProductsByCategory(productsData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryPress = (index) => {
        setSelectedCategoryIndex(index);
        const categoryId = categories[index].id;

        // Scroll to category section
        if (categoryRefs.current[categoryId]) {
            categoryRefs.current[categoryId].measureLayout(
                scrollViewRef.current,
                (x, y) => {
                    scrollViewRef.current?.scrollTo({ y: y - 10, animated: true });
                }
            );
        }
    };

    const handleProductPress = (product) => {
        navigation.navigate('ProductDetails', { product });
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Left Sidebar - Categories */}
            <View style={styles.sidebar}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    {categories.map((category, index) => (
                        <TouchableOpacity
                            key={category.id}
                            style={[
                                styles.categoryItem,
                                selectedCategoryIndex === index && styles.categoryItemActive
                            ]}
                            onPress={() => handleCategoryPress(index)}
                        >
                            <Text style={styles.categoryIcon}>{category.icon}</Text>
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategoryIndex === index && styles.categoryTextActive
                                ]}
                                numberOfLines={2}
                            >
                                {category.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Right Content - Products by Category */}
            <ScrollView
                ref={scrollViewRef}
                style={styles.content}
                showsVerticalScrollIndicator={false}
                onScroll={(event) => {
                    // Auto-update selected category based on scroll position
                    const scrollY = event.nativeEvent.contentOffset.y;

                    // Find which category section is currently at the top of the viewport
                    let newIndex = 0;
                    categories.forEach((category, index) => {
                        if (categoryRefs.current[category.id]) {
                            categoryRefs.current[category.id].measureLayout(
                                scrollViewRef.current,
                                (x, y) => {
                                    // If this category's top is above or at scroll position + 100px threshold
                                    if (y <= scrollY + 100) {
                                        newIndex = index;
                                    }
                                },
                                () => { } // error callback
                            );
                        }
                    });

                    // Only update if different to avoid unnecessary re-renders
                    if (newIndex !== selectedCategoryIndex) {
                        setSelectedCategoryIndex(newIndex);
                    }
                }}
                scrollEventThrottle={16}
            >
                {categories.map((category) => (
                    <View
                        key={category.id}
                        ref={(ref) => (categoryRefs.current[category.id] = ref)}
                        style={styles.categorySection}
                    >
                        <Text style={styles.categoryTitle}>{category.name}</Text>
                        <Text style={styles.categoryDescription}>{category.description}</Text>

                        <View style={styles.productsGrid}>
                            {(productsByCategory[category.id] || []).map((product) => (
                                <View key={product.id} style={styles.productWrapper}>
                                    <ProductCard product={product} onPress={handleProductPress} />
                                </View>
                            ))}
                        </View>

                        {(productsByCategory[category.id] || []).length === 0 && (
                            <Text style={styles.emptyText}>No products in this category</Text>
                        )}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: COLORS.background,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background,
    },
    sidebar: {
        width: SIDEBAR_WIDTH,
        backgroundColor: COLORS.white,
        borderRightWidth: 1,
        borderRightColor: COLORS.border,
    },
    categoryItem: {
        padding: SPACING.sm,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 80,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    categoryItemActive: {
        backgroundColor: COLORS.backgroundSecondary,
        borderLeftWidth: 3,
        borderLeftColor: COLORS.primary,
    },
    categoryIcon: {
        fontSize: 24,
        marginBottom: 4,
    },
    categoryText: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        textAlign: 'center',
        fontWeight: '500',
        fontFamily: FONTS.sansSerifMedium,
    },
    categoryTextActive: {
        color: COLORS.primary,
        fontWeight: '700',
        fontFamily: FONTS.sansSerifBold,
    },
    content: {
        flex: 1,
    },
    categorySection: {
        padding: SPACING.md,
        minHeight: 300,
    },
    categoryTitle: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
        marginBottom: 4,
        fontFamily: FONTS.serifBold,
        lineHeight: FONT_SIZES.xl * LINE_HEIGHTS.tight,
    },
    categoryDescription: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.md,
        fontFamily: FONTS.sansSerif,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.relaxed,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.sm,
    },
    productWrapper: {
        width: (width - SIDEBAR_WIDTH - SPACING.md * 2 - SPACING.sm) / 2,
    },
    emptyText: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textMuted,
        textAlign: 'center',
        marginTop: SPACING.lg,
        fontFamily: FONTS.sansSerif,
    },
});
