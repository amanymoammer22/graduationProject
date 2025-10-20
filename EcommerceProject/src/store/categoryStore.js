import { create } from "zustand";
import axios from "axios";
import { backendUrlApi } from "./index";

export const useCategoryStore = create((set) => ({
    categories: [],
    selectedCategory: null,
    loading: false,
    error: null,

    fetchCategories: async () => {
        try {
            set({ loading: true, error: null });
            const res = await axios.get(`${backendUrlApi}api/v1/categories`);
            set({ categories: res.data.data, loading: false });
        } catch (err) {
            console.error("Error fetching categories:", err);
            set({ error: "Failed to fetch categories", loading: false });
        }
    },
    setSelectedCategory: (category) => set({ selectedCategory: category }),
}));
