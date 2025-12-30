import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
    // State
    items: [],

    // Actions
    addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.id === product.id);

        if (existingItem) {
            // Update quantity if item already exists
            set({
                items: items.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                ),
            });
        } else {
            // Add new item
            set({
                items: [...items, { ...product, quantity }],
            });
        }
    },

    removeItem: (productId) => {
        set({
            items: get().items.filter(item => item.id !== productId),
        });
    },

    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            get().removeItem(productId);
        } else {
            set({
                items: get().items.map(item =>
                    item.id === productId ? { ...item, quantity } : item
                ),
            });
        }
    },

    clearCart: () => {
        set({ items: [] });
    },

    // Computed values
    getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
    },

    getSubtotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    getTax: () => {
        const subtotal = get().getSubtotal();
        return subtotal * 0.05; // 5% tax
    },

    getDeliveryFee: () => {
        const subtotal = get().getSubtotal();
        return subtotal > 500 ? 0 : 40; // Free delivery above ₹500
    },

    getTotal: () => {
        return get().getSubtotal() + get().getTax() + get().getDeliveryFee();
    },
}));
