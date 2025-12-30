import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZES, LINE_HEIGHTS, FONTS } from '../constants/theme';

export default function AddressHeader({ userName, address }) {
    return (
        <SafeAreaView edges={['top']} style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.content}>
                    <Text style={styles.greeting}>Hello, {userName}</Text>
                    <TouchableOpacity style={styles.addressContainer}>
                        <Text style={styles.locationIcon}>📍</Text>
                        <Text style={styles.address} numberOfLines={1}>
                            {address}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: COLORS.warmOffWhite,
    },
    container: {
        backgroundColor: COLORS.warmOffWhite,
        paddingBottom: SPACING.sm,
    },
    content: {
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.sm,
    },
    greeting: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
        fontWeight: '400',
        fontFamily: FONTS.sansSerif,
    },
    addressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationIcon: {
        fontSize: FONT_SIZES.md,
        marginRight: SPACING.xs,
    },
    address: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        flex: 1,
        lineHeight: FONT_SIZES.lg * LINE_HEIGHTS.normal,
        fontFamily: FONTS.sansSerifSemiBold,
    },
});
