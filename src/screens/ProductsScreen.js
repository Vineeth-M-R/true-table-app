import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    StyleSheet,
    ActivityIndicator,
    RefreshControl
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { getCategories, getProducts, searchProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import CategoryList from '../components/CategoryList';

export default function ProductsScreen({ navigation }) {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);

    // Fetch categories and products on mount
    useEffect(() => {
        fetchData();
    }, []);

    // Filter products when category or search changes
    useEffect(() => {
        filterProducts();
    }, [selectedCategory, searchQuery, products]);

    const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);

            // Fetch categories and products in parallel
            const [categoriesResult, productsResult] = await Promise.all([
                getCategories(),
                getProducts()
            ]);

            if (categoriesResult.error) throw categoriesResult.error;
            if (productsResult.error) throw productsResult.error;

            setCategories(categoriesResult.data || []);
            setProducts(productsResult.data || []);
        } catch (err) {
            console.error('Error fetching data:', err);
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
    };

    const filterProducts = () => {
        let filtered = products;

        // Filter by category
        if (selectedCategory) {
            filtered = filtered.filter(p => p.category_id === selectedCategory);
        }

        // Filter by search query
        if (searchQuery.trim()) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        setFilteredProducts(filtered);
    };

    const handleProductPress = (product) => {
        // Navigate to product details (to be implemented)
        console.log('Product pressed:', product.name);
        // navigation.navigate('ProductDetails', { productId: product.id });
    };

    const handleCategorySelect = (categoryId) => {
        setSelectedCategory(categoryId);
        setSearchQuery(''); // Clear search when changing category
    };

    const handleSearch = (text) => {
        setSearchQuery(text);
        setSelectedCategory(null); // Clear category filter when searching
    };

    // Render loading state
    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Loading products...</Text>
            </View>
        );
    }

    // Render error state
    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>❌ {error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products..."
                    value={searchQuery}
                    onChangeText={handleSearch}
                    placeholderTextColor={COLORS.textMuted}
                />
            </View>

            {/* Category Filter */}
            <CategoryList
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelect}
            />

            {/* Products List */}
            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductCard product={item} onPress={handleProductPress} />
                )}
                contentContainerStyle={styles.listContent}
                numColumns={2}
                columnWrapperStyle={styles.row}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[COLORS.primary]}
                    />
                }
                ListEmptyComponent={() => (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            {searchQuery ? '🔍 No products found' : '📦 No products available'}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    centerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background,
        padding: SPACING.lg,
    },
    loadingText: {
        marginTop: SPACING.md,
        fontSize: FONT_SIZES.md,
        color: COLORS.textSecondary,
    },
    errorText: {
        fontSize: FONT_SIZES.md,
        color: COLORS.error,
        textAlign: 'center',
    },
    searchContainer: {
        padding: SPACING.md,
        backgroundColor: COLORS.white,
    },
    searchInput: {
        backgroundColor: COLORS.backgroundSecondary,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm + 2,
        borderRadius: BORDER_RADIUS.md,
        fontSize: FONT_SIZES.md,
        color: COLORS.textPrimary,
    },
    listContent: {
        padding: SPACING.md,
    },
    row: {
        justifyContent: 'space-between',
        gap: SPACING.md,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xxl,
    },
    emptyText: {
        fontSize: FONT_SIZES.lg,
        color: COLORS.textMuted,
    },
});
