import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Linking
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';

export default function ProfilePage({ navigation }) {
    const handleOrdersPress = () => {
        console.log('Orders pressed');
        // navigation.navigate('Orders');
    };

    const handleAddressesPress = () => {
        console.log('Addresses pressed');
        // navigation.navigate('Addresses');
    };

    const handleChatPress = () => {
        const whatsappUrl = 'https://wa.me/919989520792';
        Linking.openURL(whatsappUrl);
    };

    const handleCallPress = () => {
        const phoneUrl = 'tel:+919989520792';
        Linking.openURL(phoneUrl);
    };

    const handleAccountSettings = () => {
        console.log('Account settings pressed');
        // navigation.navigate('AccountSettings');
    };

    const handleLogout = () => {
        console.log('Logout pressed');
        // Implement logout logic
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* User Info Header */}
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>V</Text>
                </View>
                <Text style={styles.userName}>Vineeth</Text>
                <Text style={styles.userPhone}>+91 99895 20792</Text>
            </View>

            {/* Main Actions */}
            <View style={styles.section}>
                <MenuItem
                    icon="📦"
                    title="My Orders"
                    subtitle="View your order history"
                    onPress={handleOrdersPress}
                />
                <MenuItem
                    icon="📍"
                    title="Saved Addresses"
                    subtitle="Manage delivery addresses"
                    onPress={handleAddressesPress}
                />
                <MenuItem
                    icon="💬"
                    title="Chat with Us"
                    subtitle="Get instant support"
                    onPress={handleChatPress}
                />
                <MenuItem
                    icon="📞"
                    title="Call Us"
                    subtitle="Speak to our team"
                    onPress={handleCallPress}
                    showBorder={false}
                />
            </View>

            {/* Referral Card */}
            <View style={styles.referralCard}>
                <View style={styles.referralContent}>
                    <Text style={styles.referralIcon}>🎁</Text>
                    <View style={styles.referralText}>
                        <Text style={styles.referralTitle}>Refer & Earn</Text>
                        <Text style={styles.referralSubtitle}>
                            Invite friends and get ₹100 for each referral
                        </Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.referralButton}>
                    <Text style={styles.referralButtonText}>Invite Now</Text>
                </TouchableOpacity>
            </View>

            {/* Account Settings */}
            <View style={styles.section}>
                <MenuItem
                    icon="⚙️"
                    title="Account Settings"
                    subtitle="Manage your account"
                    onPress={handleAccountSettings}
                />
                <MenuItem
                    icon="🚪"
                    title="Logout"
                    subtitle="Sign out of your account"
                    onPress={handleLogout}
                    showBorder={false}
                    danger
                />
            </View>

            {/* App Info */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>The True Table v1.0.0</Text>
                <Text style={styles.footerText}>Made with ❤️ in India</Text>
            </View>
        </ScrollView>
    );
}

function MenuItem({ icon, title, subtitle, onPress, showBorder = true, danger = false }) {
    return (
        <TouchableOpacity
            style={[styles.menuItem, !showBorder && styles.menuItemNoBorder]}
            onPress={onPress}
        >
            <View style={styles.menuIcon}>
                <Text style={styles.menuIconText}>{icon}</Text>
            </View>
            <View style={styles.menuContent}>
                <Text style={[styles.menuTitle, danger && styles.menuTitleDanger]}>
                    {title}
                </Text>
                <Text style={styles.menuSubtitle}>{subtitle}</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.white,
        alignItems: 'center',
        paddingVertical: SPACING.xl,
        paddingHorizontal: SPACING.md,
        marginBottom: SPACING.md,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SPACING.md,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '700',
        color: COLORS.white,
    },
    userName: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: 4,
    },
    userPhone: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    section: {
        backgroundColor: COLORS.white,
        marginBottom: SPACING.md,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    menuItemNoBorder: {
        borderBottomWidth: 0,
    },
    menuIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.backgroundSecondary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SPACING.md,
    },
    menuIconText: {
        fontSize: 24,
    },
    menuContent: {
        flex: 1,
    },
    menuTitle: {
        fontSize: FONT_SIZES.md,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    menuTitleDanger: {
        color: COLORS.error,
    },
    menuSubtitle: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    menuArrow: {
        fontSize: 24,
        color: COLORS.textMuted,
    },
    referralCard: {
        backgroundColor: COLORS.primary,
        marginHorizontal: SPACING.md,
        marginBottom: SPACING.md,
        borderRadius: BORDER_RADIUS.lg,
        padding: SPACING.lg,
        ...SHADOWS.md,
    },
    referralContent: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    referralIcon: {
        fontSize: 40,
        marginRight: SPACING.md,
    },
    referralText: {
        flex: 1,
    },
    referralTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
        color: COLORS.white,
        marginBottom: 4,
    },
    referralSubtitle: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.white,
        opacity: 0.9,
    },
    referralButton: {
        backgroundColor: COLORS.white,
        paddingVertical: SPACING.sm + 2,
        borderRadius: BORDER_RADIUS.md,
        alignItems: 'center',
    },
    referralButtonText: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.primary,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: SPACING.xl,
    },
    footerText: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textMuted,
        marginBottom: 4,
    },
});
