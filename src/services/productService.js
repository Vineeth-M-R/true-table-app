import { supabase } from './supabase';

// Fetch all categories
export const getCategories = async () => {
    try {
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .eq('is_active', true)
            .order('display_order', { ascending: true });

        if (error) throw error;
        return { data, error: null };
    } catch (error) {
        console.error('Error fetching categories:', error);
        return { data: null, error };
    }
};

// Fetch all products or filter by category
export const getProducts = async (categoryId = null) => {
    try {
        let query = supabase
            .from('products')
            .select(`
        *,
        categories (
          id,
          name,
          icon
        )
      `)
            .eq('is_available', true)
            .order('is_featured', { ascending: false })
            .order('name', { ascending: true });

        // Filter by category if provided
        if (categoryId) {
            query = query.eq('category_id', categoryId);
        }

        const { data, error } = await query;

        if (error) throw error;
        return { data, error: null };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { data: null, error };
    }
};

// Search products by name
export const searchProducts = async (searchTerm) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select(`
        *,
        categories (
          id,
          name,
          icon
        )
      `)
            .eq('is_available', true)
            .ilike('name', `%${searchTerm}%`)
            .order('name', { ascending: true });

        if (error) throw error;
        return { data, error: null };
    } catch (error) {
        console.error('Error searching products:', error);
        return { data: null, error };
    }
};

// Get featured products
export const getFeaturedProducts = async () => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select(`
        *,
        categories (
          id,
          name,
          icon
        )
      `)
            .eq('is_available', true)
            .eq('is_featured', true)
            .order('name', { ascending: true })
            .limit(10);

        if (error) throw error;
        return { data, error: null };
    } catch (error) {
        console.error('Error fetching featured products:', error);
        return { data: null, error };
    }
};

// Get single product details
export const getProductById = async (productId) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select(`
        *,
        categories (
          id,
          name,
          icon
        )
      `)
            .eq('id', productId)
            .single();

        if (error) throw error;
        return { data, error: null };
    } catch (error) {
        console.error('Error fetching product:', error);
        return { data: null, error };
    }
};
