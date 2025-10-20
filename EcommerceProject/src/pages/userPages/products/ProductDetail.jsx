import { useState } from "react";
import { backendUrlApi, useAuthStore } from "../../../store";
import { addToCart } from "../../../store/cartStore";
import toast from "react-hot-toast";
export default function ProductDetail({ product }) {
    const [quantity, setQuantity] = useState(1);
    const increment = () => setQuantity((prev) => prev + 1);
    const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1)); //
    const [selectedSize, setSelectedSize] = useState(null);
    const [addingToCart, setAddingToCart] = useState(false);

  
    const handleAddToCart = async () => {
        try {
            const user = useAuthStore.getState().user;
            if (!user) {
                toast.error("You are not logged in. Please log in to continue.", { duration: 2000, position: "top-center" });
                return;
            }
            if (product.hasSize && !selectedSize) {
                toast.error("Please select a size before adding to cart.", { duration: 2000, position: "top-center" });
                return;
            }
            setAddingToCart(true);
            const res = await addToCart(product._id, product.hasSize ? selectedSize : null);
            toast.success("Product added to cart successfully!", { duration: 1200, position: "top-center" });
            console.log("✅ Cart:", res.data);
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add product to cart", {
                duration: 2000,
                position: "top-center",
            });
        } finally {
            setAddingToCart(false);
        }
    };

    
    if (!product) return null;
    return (
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 font-sans items-start ">
            {/* Image */}
            <div className="flex flex-col items-center ">
                <div className="overflow-hidden rounded-2xl shadow-md">
                    <img src={`${backendUrlApi}Product/${product.imageCover}`} alt="Product" className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                </div>

                {/* Info under image */}
                <div className="mt-6 space-y-3 text-gray-600 text-sm w-full">
                    <div className="flex items-center gap-2">
                        <span>
                            <svg
                                stroke="currentColor"
                                fill="none"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                height="25px"
                                width="25px"
                                xmlns="http://www.w3.org/2000/svg">
                                <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
                                <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
                                <path d="M5 17h-2v-4m-1 -8h11v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5"></path>
                                <path d="M3 9l4 0"></path>
                            </svg>
                        </span>{" "}
                        Free shipping on orders over $100
                    </div>
                    <div className="flex items-center gap-2">
                        <span>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="25px" width="25px" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    fillRule="evenodd"
                                    d="M14.5 1.5a.5.5 0 0 1 .5.5v4.8a2.5 2.5 0 0 1-2.5 2.5H2.707l3.347 3.346a.5.5 0 0 1-.708.708l-4.2-4.2a.5.5 0 0 1 0-.708l4-4a.5.5 0 1 1 .708.708L2.707 8.3H12.5A1.5 1.5 0 0 0 14 6.8V2a.5.5 0 0 1 .5-.5"></path>
                            </svg>
                        </span>{" "}
                        30-day return policy
                    </div>
                    <div className="flex items-center gap-2">
                        <span>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" role="img" viewBox="0 0 24 24" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.957 1.3379A2.0133 2.0133 0 0 0 6 1.6074c-.967.5583-1.2985 1.7947-.7402 2.7617L8.498 9.9785H2.0215C.9049 9.9785 0 10.8835 0 12c0 1.1166.905 2.0215 2.0215 2.0215H8.498l-3.2382 5.6094c-.5583.967-.2268 2.2034.7402 2.7617.967.5582 2.2034.2267 2.7617-.7403L12 16.045l3.2383 5.6074c.5583.967 1.7947 1.2985 2.7617.7403.967-.5583 1.2985-1.7947.7402-2.7617l-3.2382-5.6094h6.4765C23.0951 14.0215 24 13.1165 24 12c0-1.1166-.905-2.0215-2.0215-2.0215H15.502l3.2382-5.6094c.5583-.967.2268-2.2034-.7402-2.7617-.967-.5582-2.2034-.2267-2.7617.7403L12 7.955 8.7617 2.3477C8.378 1.6829 7.674 1.3193 6.957 1.3379Zm9.959 1.0058c.1932-.0127.3928.0317.5781.1387.4944.2854.6565.8866.3711 1.3809l-4.1132 7.125h8.2265c.5709 0 1.0117.4408 1.0117 1.0117s-.4408 1.0117-1.0117 1.0117H14.92l-1.168-2.0234-1.168-2.0235 3.5294-6.1113c.1783-.3089.4808-.4885.8027-.5098zm-9.9336.004c.3587-.0093.7081.166.9043.5058l3.5293 6.1113-1.168 2.0235-1.168 2.0234H2.0216c-.5709 0-1.0117-.4408-1.0117-1.0117s.4408-1.0117 1.0117-1.0117h8.2265l-4.1132-7.125c-.2854-.4943-.1233-1.0955.371-1.3809a.9891.9891 0 0 1 .4766-.1347ZM9.666 14.0215h4.668l3.5312 6.1152c.2854.4943.1233 1.0955-.371 1.3809-.4942.2852-1.0956.1231-1.381-.3711L12 14.0254l-4.1133 7.121c-.2853.4943-.8867.6564-1.3808.3712-.4944-.2854-.6565-.8866-.3711-1.3809Z"></path>
                            </svg>
                        </span>{" "}
                        Authenticity guaranteed
                    </div>
                </div>
            </div>

            {/* Product info */}
            <div className="flex flex-col gap-5">
                {/* Title + Price */}
                <div className="">
                    <h2 className="text-2xl font-semibold w-full rounded-lg bg-[var(--gb-cart)] p-2 shadow-sm mb-5 ">{product.title}</h2>
                    <div className="flex justify-between gap-2 items-center">
                        <div className="flex  gap-3 font-medium w-fit rounded-lg bg-[var(--gb-cart)] p-2 shadow-sm ">
                            {product.priceAfterDiscount ? (
                                <>
                                    <div className="text-base font-semibold text-green-600">{product.priceAfterDiscount}$</div>
                                    <div className="text-base line-through text-gray-500">{product.price}$</div>
                                </>
                            ) : (
                                <div className="text-base font-semibold text-black">{product.price}$</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Description */}
                <p className="w-full rounded-lg bg-[#f2f2eb] p-2 shadow-sm break-words">{product.description}</p>

                {/* Sizes */}
                <div>
                    {product.hasSize && <h4 className="font-semibold mb-2">Size</h4>}
                    <div className="flex flex-wrap gap-2">
                        {product.size.map((s) => (
                            <button
                                key={s}
                                onClick={() => setSelectedSize(s)}
                                className={`px-4 py-2 rounded-lg font-semibold border transition-colors duration-300
                                ${selectedSize === s ? "bg-red-600 text-white border-red-600" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"}`}>
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quantity */}
                <div>
                    <h4 className="font-semibold mb-1">Quantity</h4>
                    <div className="flex items-center gap-2">
                        <button onClick={decrement} className="w-9 h-9 rounded-lg bg-[#f2f2eb] shadow-sm">
                            -
                        </button>
                        <span className="px-4">{quantity}</span>
                        <button onClick={increment} className="w-9 h-9 rounded-lg bg-[#f2f2eb] shadow-sm">
                            +
                        </button>
                    </div>
                </div>

                {/* Add to Cart */}
                {product.quantity === 0 ? (
                    <button disabled className="bg-gray-400 text-white rounded-lg px-4 py-2 cursor-not-allowed">
                        Out of Stock
                    </button>
                ) : (
                    <button
                        onClick={handleAddToCart}
                        disabled={addingToCart}
                        className={`rounded-lg px-4 py-2 text-white ${addingToCart ? "bg-gray-400 cursor-not-allowed" : "bg-[#b30d0d] hover:brightness-95"}`}>
                        {addingToCart ? "Adding..." : "Add to Cart"}
                    </button>
                )}
            </div>
        </div>
    );
}