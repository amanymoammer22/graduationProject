import { useEffect, useState } from "react";
import { fetchCart, removeToCart, updateItemToCart } from "../../store/cartStore";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaMinus, FaPlus, FaTicketAlt, FaTrashAlt } from "react-icons/fa";
import { backendUrlApi, useAuthStore } from "../../store";
import toast from "react-hot-toast";
import { Player } from "@lottiefiles/react-lottie-player";

export default function CartPage() {
    const [cart, setCart] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    let deliveryPrice = 5;
    const increment = async (index) => {
    const updatedItems = [...cartItems];
        const newQty = updatedItems[index].quantity + 1;
        

    try {
        const data = await updateItemToCart(updatedItems[index]._id, newQty);
        setCart(data.data);
        setCartItems(data.data.cartItems);
    } catch (err) {
        console.error(err);
    }
};

const decrement = async (index) => {
    const updatedItems = [...cartItems];
    if (updatedItems[index].quantity > 1) {
        const newQty = updatedItems[index].quantity - 1;

        try {
            const data = await updateItemToCart(updatedItems[index]._id, newQty);
            setCart(data.data);
            setCartItems(data.data.cartItems);
        } catch (err) {
            console.error(err);
        }
    }
};
  
      useEffect(() => {
          const getCart = async () => {
             const user = useAuthStore.getState().user; 
              if (!user) {
                  toast.error("You are not login, Please login to get access this route");
                  return;
              }
              try {
                  const data = await fetchCart();
                  setCart(data.data);
                  setCartItems(data.data.cartItems);
                 
              } catch (err) {
                  console.error(err);
              }
          };
          getCart();
      }, []);
    
    
    const handleRemove = async (itemId) => {
        try {
            const data = await removeToCart(itemId);
            setCart(data.data); 
            setCartItems(data.data.cartItems);
            if (data.data.cartItems.length === 0) {
                setCart(null);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "❌ Error removing item");
        }
    };


    if (!cart || cartItems.length === 0) return (
        <div className="flex items-center justify-center h-fit gap-8 p-5 mt-24">
            <div>
                <Player autoplay loop src="animations/Empty cart.json" style={{ width: "300px", height: "300px" }} />
                <h2 className="text-3xl p-2 font-bold">Your Cart is Empty</h2>
                <h4 className="text-lg p-2"> Add something to make me happy :)</h4>
                <Link to="/Product" className="flex items-center justify-center gap-2 p-3">
                    <button className="p-2 border rounded-xl text-[var(--MainColor)] transition duration-300 [font-family:var(--header-font)] hover:text-black text-center">continue shopping</button>
                </Link>
            </div>
        </div>
    );
    return (
        <div className="max-w-6xl mx-auto p-4 sm:p-6 bg-white mt-24 font-header">
            {/* ======= Back ======= */}
            <div className="mb-4">
                <Link to="/" className="px-4 flex items-center gap-2 text-gray-500 transition duration-300 [font-family:var(--header-font)] hover:text-[var(--MainColor)]">
                    <FaArrowLeft size={18} />
                    Back to Home
                </Link>
                <hr className="border-b border-gray-200 my-4" />
            </div>

            {/* ======= Header ======= */}
            <div className="mb-4 [font-family:var(--header-font)] text-center sm:text-left">
                <h2 className="px-4 text-xl sm:text-2xl font-semibold text-black mb-2">Shopping Cart ({cart.cartItems.length} items)</h2>
                <span className="px-4 text-sm text-gray-600">Review your items and proceed to checkout</span>
                <hr className="border-b border-gray-200 my-4" />
            </div>

            {/* ======= Cart Items ======= */}
            <div className="space-y-4">
                {/* Table header (hidden on small screens) */}
                <div className="hidden md:grid grid-cols-6 border-b border-black bg-[var(--gb-cart)] mt-6">
                    <div className="col-span-2 py-3 px-4 text-sm font-medium text-gray-600">Item</div>
                    <div className="text-center py-3 px-4 text-sm font-medium text-gray-600">Quantity</div>
                    <div className="text-center py-3 px-4 text-sm font-medium text-gray-600">Price</div>
                    <div className="text-center py-3 px-4 text-sm font-medium text-gray-600">Total</div>
                    <div className="text-center py-3 px-4 text-sm font-medium text-gray-600">Action</div>
                </div>

                {/* Items list */}
                {cart.cartItems.map((p, index) => (
                    <div key={p._id} className="flex flex-col md:grid md:grid-cols-6 gap-4 items-center py-6 border-b border-gray-300 bg-[var(--gb-cart)] rounded-xl shadow-sm">
                        {/* Image + title */}
                        <div className="col-span-2 flex flex-col sm:flex-row gap-4 w-full items-center sm:items-start text-center sm:text-left">
                            <img src={`${backendUrlApi}Product/${p.imageCover}`} alt={p.product?.title} className="w-32 h-32 object-cover rounded-xl mx-auto sm:mx-0" />
                            <div>
                                <p className="text-sm font-medium text-gray-700 line-clamp-2">{p.product?.title}</p>
                                {p.product?.hasSize && p.size && <p className="font-semibold text-sm text-gray-800 mt-1">Size: {p.size}</p>}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="text-center">
                            <div className="inline-flex items-center overflow-hidden">
                                <button
                                    onClick={() => decrement(index)}
                                    className="w-6 h-6 flex items-center justify-center text-black border-2 border-black hover:bg-[var(--MainColor)] hover:text-white rounded-full">
                                    <FaMinus className="w-3 h-3" />
                                </button>
                                <span className="w-10 h-8 flex items-center justify-center font-semibold text-sm">{p.quantity}</span>
                                <button
                                    onClick={() => increment(index)}
                                    className="w-6 h-6 flex items-center justify-center text-black border-2 border-black hover:bg-[var(--MainColor)] hover:text-white rounded-full">
                                    <FaPlus className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="text-center text-sm font-semibold text-gray-900">${p.price}</div>

                        {/* Total */}
                        <div className="text-center text-sm font-bold text-gray-900">${(p.quantity * p.price).toFixed(2)}</div>

                        {/* Remove button */}
                        <div className="text-center">
                            <button onClick={() => handleRemove(p._id)} className="p-2 text-[var(--MainColor)] hover:bg-red-100 rounded-lg transition">
                                <FaTrashAlt size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ======= Order Summary ======= */}
            <div className="mt-16 w-full flex flex-col lg:flex-row justify-between p-6 gap-10  bg-[#eeeee6] rounded-xl">
              
                <div className="flex flex-col w-full lg:w-1/2 space-y-8">
                    <div>
                        <h1 className="text-xl font-bold text-black mb-2">Order Summary</h1>
                        <p className="text-gray-700 text-sm">
                            Enjoy Free Delivery when your order reaches <span className="font-bold text-green-500">$100</span> or more 🚚
                        </p>
                    </div>
                    <hr />

                    <div className="w-full lg:w-1/3 space-y-4">
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-700">Subtotal</span>
                                <span className="text-black font-bold">${cart.totalCartPrice?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-700">Shipping</span>
                                {cart.totalPriceAfterDiscount > 100 ? <span className="text-green-600 font-bold">Free</span> : <span className="text-black font-bold">$5</span>}
                            </div>

                            {cart.discountAmount > 0 && (
                                <>
                                    <div className="flex justify-between">
                                        <span className="text-gray-700">Discount ({cart.discountPercent}%)</span>
                                        <span className="text-green-600 font-bold">-${cart.discountAmount?.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between border-t pt-2">
                                        <span className="text-gray-700">Total After Discount</span>
                                        <span className="text-black font-bold">${(cart.totalPriceAfterDiscount + (cart.totalPriceAfterDiscount > 100 ? 0 : deliveryPrice)).toFixed(2)}</span>
                                    </div>
                                </>
                            )}

                            {(!cart.discountAmount || cart.discountAmount === 0) && (
                                <div className="flex justify-between border-t pt-2">
                                    <span className="text-gray-700">Total</span>
                                    <span className="text-black font-bold">${(cart?.totalCartPrice + (cart.totalCartPrice > 100 ? 0 : deliveryPrice)).toFixed(2)}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col gap-4">
                            <Link to="/checkout">
                                <button className="w-full border border-[var(--MainColor)] bg-[var(--MainColor)] text-white hover:opacity-85 py-3 rounded font-medium text-sm transition-all">
                                    Proceed to Checkout
                                </button>
                            </Link>

                            <Link to="/product">
                                <button className="w-full border border-[var(--MainColor)] text-[var(--MainColor)] bg-white hover:bg-[var(--havericon)] hover:text-white py-3 rounded transition-all font-medium text-sm">
                                    Continue Shopping
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}
