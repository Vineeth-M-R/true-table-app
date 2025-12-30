import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    Image,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, FONTS, LINE_HEIGHTS } from '../constants/theme';
import { useCartStore } from '../store/cartStore';

const { height } = Dimensions.get('window');

// Helper component for highlights
const HighlightItem = ({ icon, text }) => (
    <View style={styles.highlightItem}>
        <Text style={styles.highlightIcon}>{icon}</Text>
        <Text style={styles.highlightText}>{text}</Text>
    </View>
);

export default function ProductDetailsScreen({ route, navigation }) {
    const { product } = route.params;
    const [quantity, setQuantity] = useState(1);
    const { addItem, getItemCount } = useCartStore();

    const discount = product.mrp && product.price < product.mrp
        ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
        : 0;

    const handleAddToCart = () => {
        addItem(product, quantity);
    };

    const handleViewCart = () => {
        navigation.navigate('Cart');
    };

    const cartItemCount = getItemCount();

    return (
        <View style={styles.container}>
            {/* Scrollable Content */}
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Product Image */}
                <View style={styles.imageContainer}>
                    {product.image_url ? (
                        <Image
                            source={{ uri: product.image_url }}
                            style={styles.image}
                            resizeMode="cover"
                        />
                    ) : (
                        <View style={styles.placeholderImage}>
                            <Text style={styles.placeholderText}>No Image</Text>
                        </View>
                    )}

                    {/* Discount Badge */}
                    {discount > 0 && (
                        <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>{discount}% off</Text>
                        </View>
                    )}
                </View>

                {/* Content Section */}
                <View style={styles.contentContainer}>
                    {/* Brand Name */}
                    <Text style={styles.brandName}>
                        {product.brand || 'The True Table'}
                    </Text>

                    {/* Product Title */}
                    <Text style={styles.productTitle}>{product.name}</Text>

                    {/* Quantity */}
                    <Text style={styles.quantityText}>
                        {product.unit_value} {product.unit}
                    </Text>

                    {/* Pricing */}
                    <View style={styles.pricingContainer}>
                        <Text style={styles.price}>₹{product.price}</Text>
                        {product.mrp && product.mrp > product.price && (
                            <>
                                <Text style={styles.mrp}>₹{product.mrp}</Text>
                                <Text style={styles.savings}>Save ₹{(product.mrp - product.price).toFixed(2)}</Text>
                            </>
                        )}
                    </View>

                    {/* Why This Product Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Why this product?</Text>
                        <View style={styles.whyContainer}>
                            <HighlightItem icon="✓" text="Minimal ingredients, maximum quality" />
                            <HighlightItem icon="✓" text="No artificial preservatives or additives" />
                            <HighlightItem icon="✓" text="Sourced from trusted suppliers" />
                            {product.is_featured && (
                                <HighlightItem icon="⭐" text="Curated by our team" />
                            )}
                        </View>
                    </View>

                    {/* About This Product */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>About this product</Text>
                        <Text style={styles.description}>
                            {product.description ||
                                `${product.name} is carefully selected for quality and freshness. We ensure every product meets our standards for clean, honest food.`}
                        </Text>
                    </View>

                    {/* Ingredient Count Badge (if available) */}
                    {product.ingredient_count && (
                        <View style={styles.section}>
                            <View style={styles.ingredientBadge}>
                                <Text style={styles.ingredientCount}>{product.ingredient_count}</Text>
                                <Text style={styles.ingredientLabel}>ingredients only</Text>
                            </View>
                        </View>
                    )}

                    {/* Stock Status */}
                    {product.stock_quantity !== undefined && (
                        <View style={styles.section}>
                            <Text style={styles.stockText}>
                                {product.stock_quantity > 0
                                    ? `${product.stock_quantity} units available`
                                    : 'Currently unavailable'}
                            </Text>
                        </View>
                    )}

                    {/* Bottom Spacing */}
                    <View style={{ height: 120 }} />
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <SafeAreaView edges={['bottom']} style={styles.actionBar}>
                <View style={styles.actionContent}>
                    <TouchableOpacity
                        style={styles.addToCartButton}
                        onPress={handleAddToCart}
                        disabled={product.stock_quantity <= 0}
                    >
                        <Text style={styles.addToCartText}>Add to table</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.viewCartButton}
                        onPress={handleViewCart}
                    >
                        <Text style={styles.viewCartText}>
                            View table {cartItemCount > 0 && `(${cartItemCount})`}
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollView: {
        flex: 1,
    },
    imageContainer: {
        width: '100%',
        height: height * 0.4,
        backgroundColor: COLORS.softSand,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        color: COLORS.textMuted,
        fontSize: FONT_SIZES.md,
    },
    discountBadge: {
        position: 'absolute',
        top: SPACING.lg,
        right: SPACING.lg,
        backgroundColor: COLORS.mutedTerracotta,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: BORDER_RADIUS.sm,
    },
    discountText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        fontFamily: FONTS.sansSerifSemiBold,
    },
    contentContainer: {
        padding: SPACING.lg,
    },
    brandName: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.oliveGreen,
        marginBottom: SPACING.xs,
        letterSpacing: 1,
        textTransform: 'uppercase',
        fontFamily: FONTS.sansSerifMedium,
    },
    productTitle: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
        marginBottom: SPACING.sm,
        lineHeight: FONT_SIZES.xxl * LINE_HEIGHTS.tight,
        fontFamily: FONTS.serifBold,
    },
    quantityText: {
        fontSize: FONT_SIZES.md,
        color: COLORS.textSecondary,
        marginBottom: SPACING.lg,
        fontFamily: FONTS.sansSerif,
    },
    pricingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    price: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
        marginRight: SPACING.md,
        fontFamily: FONTS.sansSerifBold,
    },
    mrp: {
        fontSize: FONT_SIZES.lg,
        color: COLORS.textMuted,
        textDecorationLine: 'line-through',
        marginRight: SPACING.sm,
        fontFamily: FONTS.sansSerif,
    },
    savings: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.oliveGreen,
        fontWeight: '600',
        fontFamily: FONTS.sansSerifSemiBold,
    },
    section: {
        marginBottom: SPACING.xl,
    },
    sectionTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginBottom: SPACING.md,
        fontFamily: FONTS.serifSemiBold,
    },
    whyContainer: {
        backgroundColor: COLORS.softSand,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.lg,
    },
    highlightItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: SPACING.sm,
    },
    highlightIcon: {
        fontSize: FONT_SIZES.md,
        marginRight: SPACING.sm,
        color: COLORS.oliveGreen,
    },
    highlightText: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.deepCharcoal,
        flex: 1,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.relaxed,
        fontFamily: FONTS.sansSerif,
    },
    description: {
        fontSize: FONT_SIZES.md,
        color: COLORS.textSecondary,
        lineHeight: FONT_SIZES.md * LINE_HEIGHTS.relaxed,
        fontFamily: FONTS.sansSerif,
    },
    ingredientBadge: {
        alignSelf: 'flex-start',
        backgroundColor: COLORS.oliveGreen,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
        alignItems: 'center',
    },
    ingredientCount: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '700',
        color: COLORS.warmOffWhite,
        fontFamily: FONTS.serifBold,
    },
    ingredientLabel: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.warmOffWhite,
        marginTop: 4,
        fontFamily: FONTS.sansSerif,
    },
    stockText: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        fontFamily: FONTS.sansSerif,
    },
    actionBar: {
        backgroundColor: COLORS.warmOffWhite,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    actionContent: {
        flexDirection: 'row',
        padding: SPACING.md,
        gap: SPACING.sm,
    },
    addToCartButton: {
        flex: 2,
        backgroundColor: COLORS.oliveGreen,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addToCartText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
        fontFamily: FONTS.sansSerifSemiBold,
    },
    viewCartButton: {
        flex: 1,
        backgroundColor: COLORS.softSand,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
        alignItems: 'center',
        justifyContent: 'center',
    },
    viewCartText: {
        color: COLORS.deepCharcoal,
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        fontFamily: FONTS.sansSerifSemiBold,
    },
});
