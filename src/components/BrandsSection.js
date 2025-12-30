import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, Dimensions } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS, LINE_HEIGHTS, FONTS } from '../constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const NUM_COLUMNS = 3;
const CARD_PADDING = SPACING.md * 2;
const CARD_GAP = SPACING.sm;
const CARD_WIDTH = (SCREEN_WIDTH - CARD_PADDING - (CARD_GAP * (NUM_COLUMNS - 1))) / NUM_COLUMNS;

// Mock brand data - replace with actual brand data from your backend
const BRANDS = [
    { id: '1', name: 'Amul', image: 'https://via.placeholder.com/100x100/6B7C59/FFFFFF?text=Amul' },
    { id: '2', name: 'Mother Dairy', image: 'https://via.placeholder.com/100x100/6B7C59/FFFFFF?text=Mother+Dairy' },
    { id: '3', name: 'Britannia', image: 'https://via.placeholder.com/100x100/6B7C59/FFFFFF?text=Britannia' },
    { id: '4', name: 'Nestle', image: 'https://via.placeholder.com/100x100/6B7C59/FFFFFF?text=Nestle' },
    { id: '5', name: 'ITC', image: 'https://via.placeholder.com/100x100/6B7C59/FFFFFF?text=ITC' },
    { id: '6', name: 'Parle', image: 'https://via.placeholder.com/100x100/6B7C59/FFFFFF?text=Parle' },
];

export default function BrandsSection() {
    const renderBrandCard = ({ item }) => (
        <View style={styles.brandCard}>
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: item.image }}
                    style={styles.brandImage}
                    resizeMode="contain"
                />
            </View>
            <Text style={styles.brandName} numberOfLines={1}>
                {item.name}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Brands we trust</Text>
                <Text style={styles.subtitle}>Curated for quality and transparency</Text>
            </View>

            <FlatList
                data={BRANDS}
                renderItem={renderBrandCard}
                keyExtractor={(item) => item.id}
                numColumns={NUM_COLUMNS}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.listContent}
                scrollEnabled={false}
            />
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
        lineHeight: FONT_SIZES.xl * LINE_HEIGHTS.tight,
        fontFamily: FONTS.serifBold,
    },
    subtitle: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.relaxed,
        fontFamily: FONTS.sansSerif,
    },
    listContent: {
        paddingHorizontal: SPACING.md,
    },
    row: {
        justifyContent: 'space-between',
        marginBottom: SPACING.md,
    },
    brandCard: {
        width: CARD_WIDTH,
        backgroundColor: COLORS.cardBackground,
        borderRadius: BORDER_RADIUS.md,
        padding: SPACING.md,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    imageContainer: {
        width: 60,
        height: 60,
        borderRadius: BORDER_RADIUS.sm,
        backgroundColor: COLORS.softSand,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.sm,
        overflow: 'hidden',
    },
    brandImage: {
        width: '100%',
        height: '100%',
    },
    brandName: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
        color: COLORS.deepCharcoal,
        textAlign: 'center',
    },
});
