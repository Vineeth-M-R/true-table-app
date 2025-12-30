import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { COLORS } from '../constants/theme';

// Screens
import HomeScreen from '../screens/HomeScreen';
import CategoriesPage from '../screens/CategoriesPage';
import ProfilePage from '../screens/ProfilePage';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import CategoryProductsScreen from '../screens/CategoryProductsScreen';
import CartScreen from '../screens/CartScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator for Home (includes category products, product details, and cart)
function HomeStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: COLORS.primary,
                },
                headerTintColor: COLORS.white,
                headerTitleStyle: {
                    fontWeight: '600',
                },
            }}
        >
            <Stack.Screen
                name="HomeMain"
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="CategoryProducts"
                component={CategoryProductsScreen}
                options={({ route }) => ({
                    title: route.params?.category?.name || 'Products'
                })}
            />
            <Stack.Screen
                name="ProductDetails"
                component={ProductDetailsScreen}
                options={{ title: 'Product Details' }}
            />
            <Stack.Screen
                name="Cart"
                component={CartScreen}
                options={{ title: 'My Cart' }}
            />
        </Stack.Navigator>
    );
}

// Stack Navigator for Categories (includes product details and cart)
function CategoriesStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: COLORS.primary,
                },
                headerTintColor: COLORS.white,
                headerTitleStyle: {
                    fontWeight: '600',
                },
            }}
        >
            <Stack.Screen
                name="CategoriesMain"
                component={CategoriesPage}
                options={{ title: 'All Categories' }}
            />
            <Stack.Screen
                name="ProductDetails"
                component={ProductDetailsScreen}
                options={{ title: 'Product Details' }}
            />
            <Stack.Screen
                name="Cart"
                component={CartScreen}
                options={{ title: 'My Cart' }}
            />
        </Stack.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={{
                    tabBarActiveTintColor: COLORS.oliveGreen,
                    tabBarInactiveTintColor: COLORS.textMuted,
                    tabBarStyle: {
                        backgroundColor: COLORS.white,
                        borderTopWidth: 1,
                        borderTopColor: COLORS.border,
                        paddingBottom: 5,
                        paddingTop: 5,
                        height: 60,
                    },
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '600',
                    },
                    headerShown: false,
                }}
            >
                <Tab.Screen
                    name="Home"
                    component={HomeStack}
                    options={{
                        tabBarIcon: ({ color }) => (
                            <TabIcon icon="🏠" color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="Categories"
                    component={CategoriesStack}
                    options={{
                        tabBarIcon: ({ color }) => (
                            <TabIcon icon="📂" color={color} />
                        ),
                    }}
                />
                <Tab.Screen
                    name="Profile"
                    component={ProfilePage}
                    options={{
                        tabBarIcon: ({ color }) => (
                            <TabIcon icon="👤" color={color} />
                        ),
                        headerShown: true,
                        headerStyle: {
                            backgroundColor: COLORS.oliveGreen,
                        },
                        headerTintColor: COLORS.warmOffWhite,
                        headerTitleStyle: {
                            fontWeight: '600',
                        },
                        title: 'My Profile',
                    }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}

function TabIcon({ icon, color }) {
    return (
        <Text style={{ fontSize: 24, opacity: color === COLORS.oliveGreen ? 1 : 0.5 }}>
            {icon}
        </Text>
    );
}
