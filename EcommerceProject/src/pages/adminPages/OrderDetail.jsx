import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { backendUrlApi } from "../../store";
import useAuth from "../../Auth/useAuth";
import { FaArrowLeft } from "react-icons/fa";

export default function OrderDetail() {
     const [loading, setLoading] = useState(true);
   const { orderId } = useParams();
    const [order, setOrder] = useState(null);
    const { token } = useAuth();
       const config = {
           headers: {
               Authorization: `Bearer ${token}`,
           },
       };


   useEffect(() => {
       const fetchOrder = async () => {
           try {
               const { data } = await axios.get(`${backendUrlApi}api/v1/orders/${orderId}`, config);
               setOrder(data.data);
               console.log(data.data);
               setLoading(false);
           } catch (err) {
               console.error(err);
           }
       };
       fetchOrder();
   }, [orderId]);

   if (!order) return <p>Loading...</p>;

  return (
      <div className="min-h-screen flex bg-[var(--gb-cart)] text-gray-700">
          <main className="flex-1">
              <header className=" border-b border-gray-200 px-8 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                      <Link to="/admin/orders" className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 text-gray-600">
                          <FaArrowLeft size={16} />
                          Back
                      </Link>
                      <div>
                          <p className="text-xs text-green-600">Order / Order details</p>
                          <h2 className="font-semibold text-lg text-gray-800">Order# {order ? order._id : orderId}</h2>
                      </div>
                  </div>
              </header>

              <div className="max-w-6xl mx-auto py-8 px-8">
                  {loading && <div className="p-6 bg-white border rounded mb-6">Loading order ...</div>}

                  {!loading && order && (
                      <>
                          {/* Order summary */}
                          <section className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                              <div className="flex items-start justify-between">
                                  <div>
                                      <h3 className="text-2xl font-semibold text-gray-800">Order# {order._id}</h3>
                                      <div className="mt-3 flex items-center gap-3 flex-wrap">
                                          <span className="inline-block bg-indigo-50 text-indigo-600 text-sm px-2 py-1 rounded">
                                              {order.isDelivered ? "Delivered" : order.isPaid ? "Paid" : "Pending"}
                                          </span>
                                          <div className="text-xs text-gray-500">Paid on: {order.paidAt ?? "—"}</div>
                                          <div className="text-xs text-gray-500">Placed on: {order.createdAt ?? "—"}</div>
                                          <div className="text-xs text-gray-500">Updated: {order.updatedAt ?? "—"}</div>
                                      </div>
                                  </div>
                              </div>
                          </section>

                          {/* Customer & Order */}
                          <div className="mt-6 grid grid-cols-3 gap-6">
                              <div className="bg-white border border-gray-200 rounded-lg p-5">
                                  <div className="flex justify-between items-center mb-4">
                                      <h4 className="text-sm font-medium text-gray-700">CUSTOMER & ORDER</h4>
                                  </div>
                                  <dl className="text-sm text-gray-600 space-y-3">
                                      <div className="flex justify-between">
                                          <dt>Email</dt>
                                          <dd className="text-gray-800">{order.user?.email}</dd>
                                      </div>
                                      <div className="flex justify-between">
                                          <dt>Payment method</dt>
                                          <dd className="text-gray-800">{order.paymentMethodType}</dd>
                                      </div>
                                      <div className="flex justify-between">
                                          <dt>Status</dt>
                                          <dd className="text-gray-800">{order.isDelivered ? "Delivered" : order.isPaid ? "Paid" : "Pending"}</dd>
                                      </div>
                                  </dl>
                              </div>

                              {/* Shipping */}
                              <div className="bg-white border border-gray-200 rounded-lg p-5">
                                  <div className="flex justify-between items-center mb-4">
                                      <h4 className="text-sm font-medium text-gray-700">SHIPPING ADDRESS</h4>
                                  </div>
                                  <p className="text-sm text-gray-600">
                                      {order.shippingAddress?.details}, {order.shippingAddress?.city} <br />
                                      Phone: {order.shippingAddress?.phone}
                                      <br />
                                      Postal: {order.shippingAddress?.postalCode}
                                  </p>
                              </div>
                          </div>

                          {/* Items */}
                          <div className="mt-6 bg-white border border-gray-200 rounded-lg overflow-hidden">
                              <div className="flex items-center justify-between px-6 py-4 border-b">
                                  <h4 className="font-medium text-gray-800">Items ordered</h4>
                              </div>
                              <div className="p-6">
                                  <div className="overflow-x-auto">
                                      <table className="w-full text-sm">
                                          <thead className="text-xs text-gray-500 border-b">
                                              <tr>
                                                  <th className="text-left py-3">ITEMS</th>
                                                  <th className="text-center py-3">QUANTITY</th>
                                                  <th className="text-right py-3">PRICE</th>
                                                  <th className="text-right py-3">TOTAL</th>
                                              </tr>
                                          </thead>
                                          <tbody className="divide-y">
                                              {order.cartItems?.map((it) => (
                                                  <tr key={it._id} className="h-16">
                                                      <td className="py-4">
                                                          <div className="flex items-center gap-3">
                                                              <div className="w-10 h-10 bg-gray-50 rounded flex items-center justify-center">
                                                                  <img src={`${backendUrlApi}Product/${it.product?.imageCover}`} alt="" className="w-14 h-16 object-contain" />
                                                              </div>
                                                              <div>
                                                                  <div className="text-gray-800 flex flex-col gap-2">
                                                                      <span>{it.product?.title ?? "Product"}</span>
                                                                      {it.size && <span>Size: {it.size}</span>}
                                                                      {/* <span>Size :{it.size}</span> */}
                                                                  </div>
                                                              </div>
                                                          </div>
                                                      </td>
                                                      <td className="py-4 text-center">{it.quantity}</td>
                                                      <td className="py-4 text-right">${it.price}</td>
                                                      <td className="py-4 text-right">${it.price * it.quantity}</td>
                                                  </tr>
                                              ))}
                                          </tbody>
                                      </table>
                                  </div>

                                  <div className="mt-6 space-y-3 max-w-md ml-auto">
                                      <div className="flex justify-between text-sm text-gray-600">
                                          <div>Subtotal</div>
                                          <div className="text-gray-800">${order.totalOrderPrice}</div>
                                      </div>
                                      <div className="flex justify-between text-sm text-gray-600">
                                          <div>Shipping</div>
                                          <div className="text-gray-800"> ${order.totalOrderPrice > 100 ? 0 : 5} </div>
                                      </div>

                                      <div className="flex justify-between pt-3 border-t">
                                          <div className="text-lg font-medium">Total</div>
                                          <div className="text-2xl font-bold text-gray-800">${order.totalOrderPrice + (order.totalOrderPrice > 100 ? 0 : 5)}</div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </>
                  )}
              </div>
          </main>
      </div>
  );

}

