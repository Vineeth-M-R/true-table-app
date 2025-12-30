import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS, LINE_HEIGHTS } from '../constants/theme';
import { useCartStore } from '../store/cartStore';

export default function ProductCard({ product, onPress }) {
    const { items, addItem, updateQuantity } = useCartStore();

    // Find if this product is in cart
    const cartItem = items.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const discount = product.mrp && product.price < product.mrp
        ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
        : 0;

    const handleAddToCart = (e) => {
        e.stopPropagation(); // Prevent card click
        addItem(product, 1);
    };

    const handleIncrement = (e) => {
        e.stopPropagation(); // Prevent card click
        updateQuantity(product.id, quantity + 1);
    };

    const handleDecrement = (e) => {
        e.stopPropagation(); // Prevent card click
        updateQuantity(product.id, quantity - 1);
    };

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress && onPress(product)}
            activeOpacity={0.7}
        >
            {/* Product Image */}
            <View style={styles.imageContainer}>
                {product.image_url ? (
                    <Image source={{ uri: product.image_url }} style={styles.image} />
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

            {/* Product Info */}
            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
                <Text style={styles.unit}>{product.unit_value} {product.unit}</Text>

                <View style={styles.priceRow}>
                    <View style={styles.priceContainer}>
                        <Text style={styles.price}>₹{product.price}</Text>
                        {product.mrp && product.mrp > product.price && (
                            <Text style={styles.mrp}>₹{product.mrp}</Text>
                        )}
                    </View>

                    {/* Add to Cart / Quantity Controls */}
                    {quantity === 0 ? (
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={handleAddToCart}
                        >
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.quantityControls}>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={handleDecrement}
                            >
                                <Text style={styles.quantityButtonText}>−</Text>
                            </TouchableOpacity>
                            <Text style={styles.quantityText}>{quantity}</Text>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={handleIncrement}
                            >
                                <Text style={styles.quantityButtonText}>+</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>

            {/* Stock Status */}
            {product.stock_quantity <= 0 && (
                <View style={styles.outOfStock}>
                    <Text style={styles.outOfStockText}>Out of Stock</Text>
                </View>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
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
        fontSize: FONT_SIZES.sm,
    },
    discountBadge: {
        position: 'absolute',
        top: SPACING.sm,
        right: SPACING.sm,
        backgroundColor: COLORS.mutedTerracotta,
        paddingHorizontal: SPACING.sm,
        paddingVertical: 4,
        borderRadius: BORDER_RADIUS.sm,
    },
    discountText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
    },
    info: {
        padding: SPACING.md,
    },
    name: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginBottom: 4,
        minHeight: 32,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.normal,
    },
    unit: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        marginBottom: SPACING.sm,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceContainer: {
        flex: 1,
    },
    price: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
    },
    mrp: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textMuted,
        textDecorationLine: 'line-through',
    },
    addButton: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: BORDER_RADIUS.sm,
        backgroundColor: COLORS.oliveGreen,
    },
    addButtonText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.softSand,
        borderRadius: BORDER_RADIUS.sm,
        paddingHorizontal: 4,
        paddingVertical: 4,
    },
    quantityButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.warmOffWhite,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityButtonText: {
        color: COLORS.oliveGreen,
        fontSize: FONT_SIZES.sm,
        fontWeight: '700',
    },
    quantityText: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginHorizontal: SPACING.sm,
        minWidth: 20,
        textAlign: 'center',
    },
    outOfStock: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(250, 249, 246, 0.95)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    outOfStockText: {
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
        color: COLORS.mutedTerracotta,
    },
});
