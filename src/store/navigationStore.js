import { create } from 'zustand';

export const useNavigationStore = create((set) => ({
    // Selected category to navigate to
    selectedCategoryId: null,

    // Set the category to navigate to
    setSelectedCategoryId: (categoryId) => set({ selectedCategoryId: categoryId }),

    // Clear the selected category
    clearSelectedCategoryId: () => set({ selectedCategoryId: null }),
}));
