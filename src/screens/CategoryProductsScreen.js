import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    FlatList
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';

// Mock subcategories - in production, fetch from database
const SUBCATEGORIES = {
    'Fruits & Vegetables': ['Fresh Fruits', 'Leafy Greens', 'Exotic Veggies', 'Organic'],
    'Dairy & Eggs': ['Milk', 'Cheese', 'Yogurt', 'Eggs', 'Butter'],
    'Bakery': ['Bread', 'Cakes', 'Cookies', 'Pastries'],
    'Beverages': ['Juices', 'Soft Drinks', 'Water', 'Tea & Coffee'],
    'Snacks': ['Chips', 'Cookies', 'Namkeen', 'Chocolates'],
};

export default function CategoryProductsScreen({ route, navigation }) {
    const { category } = route.params;
    const [products, setProducts] = useState([]);
    const [selectedSubcategory, setSelectedSubcategory] = useState(null);
    const [loading, setLoading] = useState(true);

    const subcategories = SUBCATEGORIES[category.name] || [];

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const { data } = await getProducts(category.id);
            setProducts(data || []);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleProductPress = (product) => {
        navigation.navigate('ProductDetails', { product });
    };

    const handleExploreAll = () => {
        // Navigate to full categories page
        navigation.navigate('Categories');
    };

    // Filter products by subcategory (mock - in production, filter by actual subcategory field)
    const filteredProducts = selectedSubcategory
        ? products.filter(p => p.name.toLowerCase().includes(selectedSubcategory.toLowerCase().split(' ')[0]))
        : products;

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Category Header */}
            <View style={styles.header}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
                <Text style={styles.categoryDescription}>{category.description}</Text>
            </View>

            {/* Subcategory Filters */}
            {subcategories.length > 0 && (
                <View style={styles.filtersContainer}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.filtersScroll}
                    >
                        <TouchableOpacity
                            style={[
                                styles.filterChip,
                                !selectedSubcategory && styles.filterChipActive
                            ]}
                            onPress={() => setSelectedSubcategory(null)}
                        >
                            <Text style={[
                                styles.filterText,
                                !selectedSubcategory && styles.filterTextActive
                            ]}>
                                All
                            </Text>
                        </TouchableOpacity>

                        {subcategories.map((subcat, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.filterChip,
                                    selectedSubcategory === subcat && styles.filterChipActive
                                ]}
                                onPress={() => setSelectedSubcategory(subcat)}
                            >
                                <Text style={[
                                    styles.filterText,
                                    selectedSubcategory === subcat && styles.filterTextActive
                                ]}>
                                    {subcat}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
            )}

            {/* Products Grid */}
            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.productWrapper}>
                        <ProductCard product={item} onPress={handleProductPress} />
                    </View>
                )}
                numColumns={2}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No products found</Text>
                    </View>
                )}
            />

            {/* Explore All Button */}
            <View style={styles.exploreContainer}>
                <TouchableOpacity
                    style={styles.exploreButton}
                    onPress={handleExploreAll}
                >
                    <Text style={styles.exploreButtonText}>
                        Explore All Categories →
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.white,
        padding: SPACING.lg,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    categoryIcon: {
        fontSize: 48,
        marginBottom: SPACING.sm,
    },
    categoryName: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    categoryDescription: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    filtersContainer: {
        backgroundColor: COLORS.white,
        paddingVertical: SPACING.sm,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    filtersScroll: {
        paddingHorizontal: SPACING.md,
        gap: SPACING.sm,
    },
    filterChip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: BORDER_RADIUS.round,
        backgroundColor: COLORS.backgroundSecondary,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    filterChipActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterText: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    filterTextActive: {
        color: COLORS.white,
    },
    listContent: {
        padding: SPACING.md,
    },
    row: {
        justifyContent: 'space-between',
        gap: SPACING.md,
    },
    productWrapper: {
        flex: 1,
        maxWidth: '48%',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xxl,
    },
    emptyText: {
        fontSize: FONT_SIZES.md,
        color: COLORS.textMuted,
    },
    exploreContainer: {
        padding: SPACING.md,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    exploreButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.md,
        alignItems: 'center',
    },
    exploreButtonText: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.white,
    },
});
