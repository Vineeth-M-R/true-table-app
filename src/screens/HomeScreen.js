import React, { useState, useEffect, useRef } from 'react';
import { View, ScrollView, StyleSheet, ActivityIndicator, Animated } from 'react-native';
import { COLORS, SPACING } from '../constants/theme';
import { getCategories } from '../services/productService';
import AddressHeader from '../components/AddressHeader';
import WelcomeBanner from '../components/WelcomeBanner';
import CategorySection from '../components/CategorySection';
import DifferentiatorsSection from '../components/DifferentiatorsSection';
import FloatingCartBar from '../components/FloatingCartBar';
import BrandsSection from '../components/BrandsSection';

import { useNavigationStore } from '../store/navigationStore';

export default function HomeScreen({ navigation }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const scrollY = useRef(new Animated.Value(0)).current;
    const lastScrollY = useRef(0);
    const setSelectedCategoryId = useNavigationStore(state => state.setSelectedCategoryId);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const { data, error } = await getCategories();
            if (error) throw error;
            setCategories(data || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleProductPress = (product) => {
        // Navigate to product details
        navigation.navigate('ProductDetails', { product });
    };

    const handleExploreAll = (category) => {
        // Set the category in global state
        setSelectedCategoryId(category.id);
        // Navigate to Categories tab
        navigation.getParent()?.navigate('Categories');
    };

    const handleViewCart = () => {
        navigation.navigate('Cart');
    };

    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        {
            useNativeDriver: false,
            listener: (event) => {
                const currentScrollY = event.nativeEvent.contentOffset.y;
                const diff = currentScrollY - lastScrollY.current;

                // Only hide/show if scrolled more than 10px to prevent flickering
                if (Math.abs(diff) < 10) {
                    return;
                }

                // Hide tab bar when scrolling down significantly
                if (diff > 0 && currentScrollY > 100) {
                    // Scrolling down
                    navigation.getParent()?.setOptions({
                        tabBarStyle: { display: 'none' }
                    });
                } else if (diff < 0 || currentScrollY < 50) {
                    // Scrolling up or near top
                    navigation.getParent()?.setOptions({
                        tabBarStyle: {
                            display: 'flex',
                            backgroundColor: COLORS.white,
                            borderTopWidth: 1,
                            borderTopColor: COLORS.border,
                            paddingBottom: 5,
                            paddingTop: 5,
                            height: 60,
                        }
                    });
                }

                lastScrollY.current = currentScrollY;
            }
        }
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Address Header */}
            <AddressHeader
                userName="Vineeth"
                address="Tarnaka, Hyderabad"
            />

            {/* Scrollable Content */}
            <Animated.ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                {/* Welcome Banner */}
                <WelcomeBanner />

                {/* Categories Section with Inline Products */}
                <CategorySection
                    categories={categories}
                    onProductPress={handleProductPress}
                    onExploreAll={handleExploreAll}
                />

                {/* Most Loved Brands */}
                <BrandsSection />

                {/* How We're Different */}
                <DifferentiatorsSection />
            </Animated.ScrollView>

            {/* Floating Cart Bar */}
            <FloatingCartBar onPress={handleViewCart} />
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
    scrollView: {
        flex: 1,
    },
});
