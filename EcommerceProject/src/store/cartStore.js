import axios from "axios";
import { backendUrlApi, useAuthStore } from ".";
import toast from "react-hot-toast";

const API = axios.create({
    baseURL: backendUrlApi,
});


API.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token; 
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

/**
 * Add product to cart
 * @param {string} productId
 * @param {string|null} size
 * @returns {Promise<Object>} response data
 */
export async function addToCart(productId, size = null) {
    try {

        const res = await API.post("api/v1/cart", {
            productId,
            size,
        });
        return res.data;
    } catch (err) {
        toast.error(err.response?.data?.message || "❌ Add to cart failed");
    }
}


export async function fetchCart() {
    try {
        const res = await API.get("api/v1/cart")
        return res.data;
    } catch (err) {
        const message = err.response?.data?.message;
        if (message && message.includes("There is no cart for this user id")) {
            return { status: "success", data: { cartItems: [] } };
        }
        toast.error(err.response?.data?.message || "❌ Fetch cart failed");
    }
}


export async function removeToCart(itemId) {
    try {
        const res = await API.delete(`api/v1/cart/${itemId}`);
        return res.data;
    } catch (err) {
        toast.error(err.response?.data?.message || "❌  Remove from cart failed");
       
    }
}

export async function updateItemToCart(itemId, quantity) {
    try {
        const res = await API.put(`api/v1/cart/${itemId}`, {quantity});
        return res.data;
    } catch (err) {
        toast.error(err.response?.data?.message || "❌ Update cart item failed");
    
    }
}
