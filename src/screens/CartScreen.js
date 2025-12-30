import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS, LINE_HEIGHTS } from '../constants/theme';
import { useCartStore } from '../store/cartStore';

export default function CartScreen({ navigation }) {
    const { items, updateQuantity, removeItem, getSubtotal, getTax, getDeliveryFee, getTotal } = useCartStore();

    const handleCompleteOrder = () => {
        console.log('Complete order pressed');
        // TODO: Navigate to checkout/payment screen
    };

    if (items.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyIcon}>🍽️</Text>
                <Text style={styles.emptyTitle}>Your table is empty</Text>
                <Text style={styles.emptySubtitle}>Start adding items you trust</Text>
                <TouchableOpacity
                    style={styles.shopButton}
                    onPress={() => {
                        navigation.popToTop();
                        setTimeout(() => {
                            navigation.getParent()?.navigate('Home');
                        }, 100);
                    }}
                >
                    <Text style={styles.shopButtonText}>Browse products</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.itemsContainer}>
                    {items.map((item) => (
                        <View key={item.id} style={styles.cartItem}>
                            {/* Product Image */}
                            <View style={styles.imageContainer}>
                                {item.image_url ? (
                                    <Image source={{ uri: item.image_url }} style={styles.image} />
                                ) : (
                                    <View style={styles.placeholderImage}>
                                        <Text style={styles.placeholderText}>No Image</Text>
                                    </View>
                                )}
                            </View>

                            {/* Product Info */}
                            <View style={styles.itemInfo}>
                                <Text style={styles.itemName} numberOfLines={2}>
                                    {item.name}
                                </Text>
                                <Text style={styles.itemUnit}>
                                    {item.unit_value} {item.unit}
                                </Text>
                                <Text style={styles.itemPrice}>₹{item.price}</Text>
                            </View>

                            {/* Quantity Controls */}
                            <View style={styles.controls}>
                                <View style={styles.quantityControls}>
                                    <TouchableOpacity
                                        style={styles.quantityButton}
                                        onPress={() => updateQuantity(item.id, item.quantity - 1)}
                                    >
                                        <Text style={styles.quantityButtonText}>−</Text>
                                    </TouchableOpacity>
                                    <Text style={styles.quantityText}>{item.quantity}</Text>
                                    <TouchableOpacity
                                        style={styles.quantityButton}
                                        onPress={() => updateQuantity(item.id, item.quantity + 1)}
                                    >
                                        <Text style={styles.quantityButtonText}>+</Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Remove Button */}
                                <TouchableOpacity
                                    style={styles.removeButton}
                                    onPress={() => removeItem(item.id)}
                                >
                                    <Text style={styles.removeButtonText}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Order Summary */}
                <View style={styles.summaryContainer}>
                    <Text style={styles.summaryTitle}>Order summary</Text>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>₹{getSubtotal().toFixed(2)}</Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Tax (5%)</Text>
                        <Text style={styles.summaryValue}>₹{getTax().toFixed(2)}</Text>
                    </View>

                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Delivery</Text>
                        <Text style={styles.summaryValue}>
                            {getDeliveryFee() === 0 ? 'Free' : `₹${getDeliveryFee().toFixed(2)}`}
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.summaryRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>₹{getTotal().toFixed(2)}</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <SafeAreaView edges={['bottom']} style={styles.bottomBar}>
                <View style={styles.bottomContent}>
                    <View>
                        <Text style={styles.bottomLabel}>Total amount</Text>
                        <Text style={styles.bottomTotal}>₹{getTotal().toFixed(2)}</Text>
                    </View>
                    <TouchableOpacity style={styles.orderButton} onPress={handleCompleteOrder}>
                        <Text style={styles.orderButtonText}>Complete order</Text>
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
    itemsContainer: {
        padding: SPACING.md,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    imageContainer: {
        width: 80,
        height: 80,
        borderRadius: BORDER_RADIUS.sm,
        backgroundColor: COLORS.softSand,
        overflow: 'hidden',
        marginRight: SPACING.md,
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
        fontSize: FONT_SIZES.xs,
    },
    itemInfo: {
        flex: 1,
        justifyContent: 'space-between',
    },
    itemName: {
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginBottom: 4,
        lineHeight: FONT_SIZES.md * LINE_HEIGHTS.normal,
    },
    itemUnit: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    itemPrice: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
    },
    controls: {
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.softSand,
        borderRadius: BORDER_RADIUS.sm,
        padding: 4,
    },
    quantityButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.warmOffWhite,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantityButtonText: {
        color: COLORS.oliveGreen,
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
    },
    quantityText: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginHorizontal: SPACING.md,
        minWidth: 24,
        textAlign: 'center',
    },
    removeButton: {
        paddingVertical: SPACING.xs,
    },
    removeButtonText: {
        color: COLORS.mutedTerracotta,
        fontSize: FONT_SIZES.xs,
        fontWeight: '500',
    },
    summaryContainer: {
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.lg,
        margin: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    summaryTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        marginBottom: SPACING.md,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    summaryLabel: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    summaryValue: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.md,
    },
    totalLabel: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
    },
    totalValue: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
    },
    bottomBar: {
        backgroundColor: COLORS.warmOffWhite,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
    bottomContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
    },
    bottomLabel: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    bottomTotal: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
    },
    orderButton: {
        backgroundColor: COLORS.oliveGreen,
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
    },
    orderButtonText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.background,
        padding: SPACING.xl,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: SPACING.lg,
    },
    emptyTitle: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '700',
        color: COLORS.deepCharcoal,
        marginBottom: SPACING.sm,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: FONT_SIZES.md,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xl,
        textAlign: 'center',
        lineHeight: FONT_SIZES.md * LINE_HEIGHTS.relaxed,
    },
    shopButton: {
        backgroundColor: COLORS.oliveGreen,
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.md,
        borderRadius: BORDER_RADIUS.sm,
    },
    shopButtonText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
    },
});
