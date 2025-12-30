import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useCartStore } from '../store/cartStore';

export default function FloatingCartBar({ onPress }) {
    const { items, getItemCount, getTotal } = useCartStore();
    const slideAnim = useRef(new Animated.Value(100)).current;

    useEffect(() => {
        if (items.length > 0) {
            // Slide up
            Animated.spring(slideAnim, {
                toValue: 0,
                useNativeDriver: true,
                tension: 50,
                friction: 7,
            }).start();
        } else {
            // Slide down
            Animated.spring(slideAnim, {
                toValue: 100,
                useNativeDriver: true,
                tension: 50,
                friction: 7,
            }).start();
        }
    }, [items.length]);

    if (items.length === 0) {
        return null;
    }

    const itemCount = getItemCount();
    const total = getTotal();

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [{ translateY: slideAnim }]
                }
            ]}
        >
            <TouchableOpacity
                style={styles.bar}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <View style={styles.content}>
                    <View style={styles.leftSection}>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{itemCount}</Text>
                        </View>
                        <Text style={styles.itemText}>
                            {itemCount} {itemCount === 1 ? 'item' : 'items'} in table
                        </Text>
                    </View>

                    <View style={styles.rightSection}>
                        <Text style={styles.totalText}>₹{total.toFixed(0)}</Text>
                        <Text style={styles.viewCartText}>View table →</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 65, // Just above bottom navigation
        left: 0,
        right: 0,
        paddingHorizontal: SPACING.md,
    },
    bar: {
        backgroundColor: COLORS.oliveGreen,
        borderRadius: BORDER_RADIUS.md,
        ...SHADOWS.md,
    },
    content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.lg,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    badge: {
        backgroundColor: COLORS.warmOffWhite,
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.sm,
    },
    badgeText: {
        color: COLORS.oliveGreen,
        fontSize: FONT_SIZES.xs,
        fontWeight: '700',
    },
    itemText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.sm,
        fontWeight: '500',
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SPACING.sm,
    },
    totalText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
    },
    viewCartText: {
        color: COLORS.warmOffWhite,
        fontSize: FONT_SIZES.xs,
        fontWeight: '500',
        opacity: 0.9,
    },
});
