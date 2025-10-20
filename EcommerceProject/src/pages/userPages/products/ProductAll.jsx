import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrlApi, useAuthStore } from "../../../store";
import ProductPagination from "./ProductPagination";
import FilterDrawer from "./FilterDrawer";
import { FaEye, FaHeart, FaTimes } from "react-icons/fa";
import { Player } from "@lottiefiles/react-lottie-player";
import toast from "react-hot-toast";
import { addToCart } from "../../../store/cartStore";
import { addToWishlist } from "../../../store/wishlistStore";
import ProductDetail from "./ProductDetail";
import SearchProd from "./SearchProd";
import DiscountPopup from "./DiscountPopup";

const SIZES = ["S", "M", "L", "XL"];

export default function ProductAll() {
    const [products, setProducts] = useState([]);
    const [minPrice, setMin] = useState(0);
    const [maxPrice, setMax] = useState(500);
    const [sizes, setSizes] = useState(new Set());
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState("");
    const [addingToCart, setAddingToCart] = useState({});


    const toggleSize = (s) => {
        setSizes((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(s)) {
                newSet.delete(s);
            } else {
                newSet.add(s);
            }
            return newSet;
        });
    };

    const handleAddToCart = async (p) => {
        try {
            const user = useAuthStore.getState().user;
            if (!user) {
                toast.error("You are not login, Please login to get access this route");
                return;
            }
              setAddingToCart((prev) => ({ ...prev, [p._id]: true }));
            const res = await addToCart(p._id, SIZES[1]);
            toast.success("Product added to cart successfully..!", { duration: 1200, position: "top-center" });
            console.log("✅ Cart:", res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setAddingToCart((prev) => ({ ...prev, [p._id]: false }));
        }
    };

    const handleAddToWishlist = async (p) => {
        const user = useAuthStore.getState().user;
        if (!user) {
            toast.error("You are not login, Please login to get access this route");
            return;
        }
        try {
            const res = await addToWishlist(p._id);
            toast.success("Product added to Wishlist successfully..!", { duration: 1200, position: "top-center" });
            console.log("✅ Wishlist:", res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleApplyFilter = () => {
        setPage(1);
        fetchProducts(1, minPrice, maxPrice, sizes);
    };

    const handleClearFilters = () => {
        setMin(0);
        setMax(500);
        const clearedSizes = new Set();
        setSizes(clearedSizes);
        setPage(1);
        fetchProducts(1, 0, 500, clearedSizes);
    };

    const fetchProducts = async (currentPage = 1) => {
        try {
            setLoading(true);
            const params = new URLSearchParams();
            params.append("page", currentPage);
            params.append("limit", 8);
            if (keyword) params.append("keyword", keyword);
            if (minPrice !== undefined) params.append("price[gte]", minPrice);
            if (maxPrice !== undefined) params.append("price[lte]", maxPrice);
            if (sizes && sizes.size > 0) {
                [...sizes].forEach((s) => params.append("size", s));
            }

            const res = await axios.get(`${backendUrlApi}api/v1/products?${params.toString()}`);
            setProducts(res.data.data);
            setTotalPages(res.data.paginationResult?.numberOfPages || 1);
        } catch (err) {
            console.error("Error fetching products:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts(page);
    }, [page, keyword]);

    return (
        <div className="text-neutral-900 font-[Abhaya Libre,serif] bg-[var(--bgStory)] font-header">
            <div className="grid grid-cols-[280px_1fr] gap-6 p-6 max-lg:grid-cols-1">
                {/* Filter Card */}
                <div className="flex gap-6">
                    <FilterDrawer
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        setMin={setMin}
                        setMax={setMax}
                        sizes={sizes}
                        setSizes={setSizes}
                        toggleSize={toggleSize}
                        onApply={handleApplyFilter}
                        onClear={handleClearFilters}
                        SIZES={SIZES}
                    />
                </div>

                <main className="space-y-6">
                    <DiscountPopup />
                    {/* search */}
                    <div className="w-full md:w-1/2 mx-auto py-5">
                        <SearchProd
                            setKeyword={(value) => {
                                setKeyword(value);
                                setPage(1);
                            }}
                        />
                    </div>

                    {/* Products */}
                    <div className="grid gap-8 grid-cols-[repeat(auto-fill,minmax(260px,1fr))] ">
                        {loading ? (
                            <Player autoplay loop src="animations/Loading Dots.json" style={{ width: "300px", height: "300px" }} />
                        ) : (
                            products.map((p) => (
                                <article key={p._id} className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 group ">
                                    <div className="w-full relative md:aspect-[3/4] aspect-[4/3] overflow-hidden border-b border-neutral-100 group ">
                                        <div className="w-full h-full pb-2">
                                            <img
                                                src={`${backendUrlApi}Product/${p.imageCover}`}
                                                alt={p.title}
                                                className="w-full h-full object-cover  transition-transform duration-500 group-hover:scale-110 rounded-2xl "
                                                loading="lazy"
                                            />
                                        </div>
                                        <div
                                            className="flex gap-2 absolute left-1/2  bottom-5 transform -translate-x-1/2   bg-transparent overflow-hidden
                                            transition-all duration-500 opacity-100 md:opacity-0  md:group-hover:opacity-100 md:group-hover:bottom-10">
                                            <button onClick={() => handleAddToWishlist(p)} className="bg-white p-2 rounded-xl shadow-md hover:bg-red-200 transition">
                                                <FaHeart size={20} className="  text-[var(--MainColor)]" />
                                            </button>
                                            <button onClick={() => setSelectedProduct(p)} className="bg-white p-2 rounded-xl shadow-md hover:bg-red-200 transition">
                                                <FaEye size={20} className=" text-[var(--MainColor)]" />{" "}
                                            </button>
                                        </div>
                                    </div>

                                    {selectedProduct && (
                                        <div className="fixed inset-0 z-[999] flex items-center justify-center">
                                            <div className="absolute inset-0 bg-white/10 " onClick={() => setSelectedProduct(null)}></div>
                                            <div
                                                className="relative bg-white rounded-2xl shadow-2xl w-full  max-w-[95%] sm:max-w-[700px] 
                                                  max-h-[90vh] overflow-y-auto p-4 sm:p-6 z-10">
                                                <button className="sticky top-2 right-2 float-right text-gray-600 hover:text-red-600 transition" onClick={() => setSelectedProduct(null)}>
                                                    <FaTimes size={22} />
                                                </button>

                                                <div className="mt-8">
                                                    <ProductDetail product={selectedProduct} />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="p-3.5">
                                        <div className="text-neutral-500 text-xs mb-1 flex justify-between">
                                            <h3 className="text-base leading-snug mb-3  capitalize ">{p.title}</h3>
                                        </div>

                                        <div className="flex justify-between gap-2 items-center mt-4">
                                            <div className="flex  gap-3">
                                                {p.quantity === 0 ? (
                                                    <button disabled className="bg-gray-400 text-white rounded-lg px-4 py-2 cursor-not-allowed">
                                                        Out of Stock
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleAddToCart(p)}
                                                        disabled={addingToCart[p._id]}
                                                        className={`rounded-lg px-4 py-2 text-white ${addingToCart[p._id] ? "bg-gray-400 cursor-not-allowed" : "bg-[#b30d0d] hover:brightness-95"}`}>
                                                        {addingToCart[p._id] ? "Adding..." : "Add to Cart"}
                                                    </button>
                                                )}
                                            </div>
                                            <div>
                                                {p.quantity === 0 ? (
                                                    <button disabled className="bg-gray-400 text-white rounded-lg px-4 py-2 cursor-not-allowed">
                                                        Out of Stock
                                                    </button>
                                                ) : (
                                                    <button onClick={() => handleAddToCart(p)} className="bg-[#b30d0d] text-white rounded-lg px-4 py-2 hover:brightness-95">
                                                        Add to Cart
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>
                    <ProductPagination page={page} total={totalPages} onChange={(newPage) => setPage(newPage)} />
                </main>
            </div>
        </div>
    );
}