import { BiMinus, BiPlus } from "react-icons/bi";
import { useEffect, useState } from "react";
import axios from "axios";
import { loadStripe } from "@stripe/stripe-js";
import * as Yup from "yup";
import { useFormik } from "formik";
import { fetchCart, updateItemToCart } from "../../store/cartStore";
import toast from "react-hot-toast";
import { backendUrlApi, useAuthStore } from "../../store";
import useAuth from "../../Auth/useAuth";

const axiosInstance = axios.create({ baseURL: backendUrlApi });
const stripePromise = loadStripe("pk_test_51SFk8w4XItoyFKpZ9JCFacfZlxoQjwQwVqvSuQIjg5lMo7yH8IaED8VlRuGMllj30vB7XxUCUYQA2aL6mSkF1Azp00qUAoI5qI");
  
export default function CheckoutPage() {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cart, setCart] = useState(null);
  const [cartItems, setCartItems] = useState([]);
    // const { user ,token } = useAuth ;
    const { token } = useAuth();
    const { user } = useAuth();
    let deliveryPrice = 5;

  // ✅ Formik + Yup
  const formik = useFormik({
      initialValues: {
          name: "",
          phone: "",
          email: "",
          city: "",
          country: "",
          zip: "",
          address: "",
      },
      validationSchema: Yup.object({
          name: Yup.string().required("Name is required"),
          phone: Yup.string()
              .matches(/^[0-9]{7,15}$/, "Enter valid phone number")
              .required("Phone is required"),
          email: Yup.string().email("Enter valid email").required("Email is required"),
          city: Yup.string().required("City is required"),
          country: Yup.string().required("Country is required"),
          zip: Yup.string().required("ZIP is required"),
          address: Yup.string().min(5, "Address too short").required("Address is required"),
      }),

      onSubmit: async (values) => {
          try {
              const shippingPrice = cart?.totalCartPrice > 100 ? 0 : deliveryPrice;
              setLoading(true);
              axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
              if (paymentMethod === "cash") {
                  const orderRes = await axiosInstance.post(`/api/v1/orders/${cart._id}`, {
                      user: user._id,
                      shippingAddress: {
                          details: values.address,
                          phone: values.phone,
                          city: values.city,
                      },
                      paymentMethod: "cash",
                      shippingPrice,
                      headers: {
                          "Content-Type": "application/json",
                      },
                  });
                console.log(orderRes.data);
                toast.success("✅ Order created successfully with Cash on Delivery!");
              } else if (paymentMethod === "card") {
                  // 💳Stripe
                  const sessionRes = await axiosInstance.get(`/api/v1/orders/checkout-session/${cart._id}`);

                  const stripe = await stripePromise;
                  const { error } = await stripe.redirectToCheckout({
                      sessionId: sessionRes.data.session.id,
                  });

                  if (error) toast.error(error.message);
              }
          } catch (err) {
              console.error(err);
              toast.error(err.response?.data?.message || "Something went wrong while creating order.");
          } finally {
              setLoading(false);
          }
      },
  });


  const increment = async (index) => {
    const updatedItems = [...cartItems];
    const newQty = updatedItems[index].quantity + 1;
    try {
      const data = await updateItemToCart(updatedItems[index]._id, newQty);
      setCart(data.data);
      setCartItems(data.data.cartItems);
    } catch {
      toast.error("Failed to update quantity");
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
      } catch {
        toast.error("Failed to update quantity");
      }
    }
  };

  useEffect(() => {
    const getCart = async () => {
      const user = useAuthStore.getState().user;
      if (!user) {
        toast.error("You are not logged in!");
        return;
      }
      try {
        const data = await fetchCart();
          setCart(data.data);
        setCartItems(data.data.cartItems);
      } catch {
        toast.error("Failed to fetch cart");
      }
    };
    getCart();
  }, []);

  return (
      <div className="min-h-screen bg-gray-50 p-5 mt-24 font-header">
          <div className="max-w-6xl mx-auto flex sm:flex-row flex-col gap-5">
              {/* Left - Shipping Form */}
              <form onSubmit={formik.handleSubmit} className="flex-1 bg-white p-8 rounded-lg shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Shipping Information</h2>
                  <div className="space-y-5">
                      {Object.keys(formik.initialValues).map((field) => (
                          <div key={field}>
                              <label className="block text-sm text-gray-600 mb-1">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                              <input
                                  name={field}
                                  type={field === "email" ? "email" : "text"}
                                  value={formik.values[field]}
                                  onChange={formik.handleChange}
                                  onBlur={formik.handleBlur}
                                  className={`w-full px-3 py-3 bg-gray-50 border rounded text-sm focus:outline-none ${
                                      formik.touched[field] && formik.errors[field] ? "border-red-400" : "border-gray-200 focus:border-[var(--MainColor)]"
                                  }`}
                              />
                              {formik.touched[field] && formik.errors[field] && <p className="text-red-500 text-xs mt-1">{formik.errors[field]}</p>}
                          </div>
                      ))}
                  </div>

                  <div className="mt-8">
                      <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h2>
                      <div className="flex gap-6">
                          <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="payment" value="card" onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" />
                              <span className="text-sm text-gray-700">Online payment</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="payment" value="cash" defaultChecked onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" />
                              <span className="text-sm text-[var(--MainColor)]">Cash on delivery</span>
                          </label>
                      </div>
                  </div>

                  <button type="submit" disabled={loading || cartItems.length === 0} className="w-full mt-5 py-3 bg-[var(--MainColor)] text-white rounded-md font-semibold text-base">
                      {loading ? "Processing..." : "Confirm order"}
                  </button>
              </form>

              {/* Right - Order Summary */}
              <div className="w-1/2 bg-white p-8 rounded-lg shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-5">Order summary</h2>
                  <div className="space-y-4">
                      {cartItems.length > 0 ? (
                          cartItems.map((item, index) => (
                              <div key={item._id} className="flex items-center py-4 border-b border-gray-100 gap-">
                                  <div className="w-30 h-30 rounded overflow-hidden mr-4">
                                      <img src={`${backendUrlApi}Product/${item.imageCover}`} alt={item.product.title} className="w-full h-full object-cover" />
                                  </div>
                                  <div className="flex-1 flex flex-col justify-between">
                                      <div className="mb-2 ">
                                          <h3 className="text-sm font-semibold text-gray-900">{item.product.title}</h3>
                                          {item.product?.hasSize && item.size && <p className="font-semibold text-sm text-gray-800">Size | {item.size}</p>}
                                      </div>
                                      <div className="flex items-center justify-between">
                                          <p className="text-base font-semibold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                          <div className="flex items-center gap-3 ml-4">
                                              <button
                                                  onClick={() => decrement(index)}
                                                  className="w-6 h-6 border-2 border-[var(--MainColor)] rounded-full flex items-center justify-center hover:bg-gray-50">
                                                  <BiMinus size={15} className="text-[var(--MainColor)]" />
                                              </button>
                                              <span className="text-sm min-w-4 text-center">{item.quantity}</span>
                                              <button
                                                  onClick={() => increment(index)}
                                                  className="w-6 h-6 border-2 border-[var(--MainColor)] rounded-full flex items-center justify-center hover:bg-gray-50">
                                                  <BiPlus size={15} className="text-[var(--MainColor)]" />
                                              </button>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          ))
                      ) : (
                          <p className="text-center text-gray-500">Your cart is empty</p>
                      )}
                      <div className="flex justify-between">
                          <span className="text-gray-700">Subtotal</span>
                          <span className="text-black font-bold">${cart?.totalCartPrice?.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between text-sm">
                          <span className="text-gray-700">Shipping </span>
                          <span> ${cart?.shippingPrice ?? (cart?.totalCartPrice > 100 ? 0 : deliveryPrice)} </span>{" "}
                      </div>

                      {cart && cart.discountAmount > 0 ? (
                          <>
                              <div className="flex justify-between">
                                  <span className="text-gray-700">Discount ({cart.discountPercent}%)</span>
                                  <span className="text-green-600 font-bold">-${cart.discountAmount?.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between border-t pt-2 font-bold ">
                                  <span className="text-gray-700 ">Total</span>${(cart.totalPriceAfterDiscount + (cart.totalPriceAfterDiscount > 100 ? 0 : deliveryPrice)).toFixed(2)}
                              </div>
                          </>
                      ) : (
                          <div className="flex justify-between border-t pt-2">
                              <span className="text-gray-700 font-medium">Total </span>
                              <span className="text-black font-semibold">${(cart?.totalCartPrice > 100 ? cart.totalCartPrice : cart?.totalCartPrice + deliveryPrice).toFixed(2) || "0.00"}</span>
                          </div>
                      )}
                  </div>
              </div>
          </div>
      </div>
  );
}
