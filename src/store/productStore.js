import { create } from 'zustand';
import { getProducts, getCategories, searchProducts } from '../services/productService';

export const useProductStore = create((set, get) => ({
    // State
    products: [],
    categories: [],
    selectedCategory: null,
    searchQuery: '',
    loading: false,
    error: null,
    lastFetch: null,

    // Cache duration: 5 minutes
    CACHE_DURATION: 5 * 60 * 1000,

    // Actions
    fetchProducts: async (forceRefresh = false) => {
        const { lastFetch, CACHE_DURATION } = get();

        // Return cached data if still valid
        if (!forceRefresh && lastFetch && Date.now() - lastFetch < CACHE_DURATION) {
            return;
        }

        set({ loading: true, error: null });

        try {
            const { data, error } = await getProducts();

            if (error) throw error;

            set({
                products: data || [],
                loading: false,
                lastFetch: Date.now()
            });
        } catch (error) {
            set({
                error: error.message || 'Failed to fetch products',
                loading: false
            });
        }
    },

    fetchCategories: async () => {
        try {
            const { data, error } = await getCategories();

            if (error) throw error;

            set({ categories: data || [] });
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    },

    setSelectedCategory: (categoryId) => {
        set({ selectedCategory: categoryId, searchQuery: '' });
    },

    setSearchQuery: (query) => {
        set({ searchQuery: query, selectedCategory: null });
    },

    // Computed/filtered products
    getFilteredProducts: () => {
        const { products, selectedCategory, searchQuery } = get();
        let filtered = products;

        // Filter by category
        if (selectedCategory) {
            filtered = filtered.filter(p => p.category_id === selectedCategory);
        }

        // Filter by search
        if (searchQuery.trim()) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        return filtered;
    },

    // Clear cache and refetch
    refresh: async () => {
        await get().fetchProducts(true);
    },

    // Reset store
    reset: () => {
        set({
            products: [],
            categories: [],
            selectedCategory: null,
            searchQuery: '',
            loading: false,
            error: null,
            lastFetch: null,
        });
    },
}));
