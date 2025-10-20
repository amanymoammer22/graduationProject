import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrlApi } from "../../store";
import useAuth from "../../Auth/useAuth";
import { FaMoneyBillWaveAlt, FaRegCreditCard, FaSearch, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Pagination from "./Pagination";

export default function Orders() {
  const STATUS = ["pending", "paid", "delivered"];
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
    const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
    const [status, setStatus] = useState(""); 
    const [allOrders, setAllOrders] = useState([]);
     const [query, setQuery] = useState("");
  const limit = 10;
  const { token } = useAuth();
   const config = {
       headers: {
           Authorization: `Bearer ${token}`,
       },
   };

  const fetchOrders = async (p = 1 ) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
        params.set("page", p);
        params.set("keyword", query);
      params.set("limit", limit);
      params.set("sort", "-createdAt");

        const res = await axios.get(`${backendUrlApi}api/v1/orders?${params}`, config);
          const data = res.data?.data || [];
         setAllOrders(data);
      setOrders(res.data?.data || []);
      setPages(res.data?.paginationResult?.numberOfPages || 1);
      setPage(p);
    } catch (e) {
      console.error(e);
      setOrders([]);
      setPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
      fetchOrders(1 );
  }, [query]);

     useEffect(() => {
         if (!status) {
             setOrders(allOrders);
         } else {
             setOrders(allOrders.filter((o) => getOrderStatus(o) === status));
         }
     }, [status, allOrders]);

     const getOrderStatus = (o) => {
         if (o.isDelivered) return "delivered";
         if (o.isPaid) return "paid";
         return "pending";
     };

const updateStatus = async (order) => {
    let endpoint = "";
    if (order.isPaid && !order.isDelivered) {
        if (!confirm(`Mark this order as delivered?`)) return;
        endpoint = "deliver";
    } else if (!order.isPaid) {
        if (!confirm(`Mark this order as paid?`)) return;
        endpoint = "pay";
    } else {
        return; // delivered, no action
    }

    try {
        await axios.put(`${backendUrlApi}api/v1/orders/${order._id}/${endpoint}`, {}, config);
        fetchOrders(page); 

    } catch {
       console.error("Failed to update order status");
    }
};

  const fmtDate = (d) =>
    new Date(d).toLocaleDateString(undefined, {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

  const empty = !loading && orders.length === 0;

  return (
      <div className="p-4 md:p-6 bg-[var(--gb-cart)] min-h-screen font-header ">
          <div className="rounded-xl bg-white/60 px-4 py-3 mb-4 text-gray-700 shadow-sm flex md:items-center justify-between md:flex-row flex-col gap-2 ">
              <h2 className="text-3xl font-extrabold text-black">Manage Orders</h2>
              <div className="relative">
                  <input
                      value={query}
                      onChange={(e) => {
                          setQuery(e.target.value);
                          setPage(1);
                      }}
                      placeholder="Search by phone, or city or pyment method..."
                      className="border rounded-full px-4 py-2 w-80 text-sm bg-gray-50"
                  />
              </div>

              <form className="flex flex-wrap items-center gap-2 mb-3">
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="bg-white rounded-lg px-3 py-2 border">
                      <option value="">All statuses</option>
                      {STATUS.map((s) => (
                          <option key={s} value={s}>
                              {s}
                          </option>
                      ))}
                  </select>
              </form>
          </div>

          {/* Card */}
          <div className="rounded-2xl bg-white/70 shadow-sm p-3 md:p-4">
              <div className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                  <span>🛒</span>
                  <span>Orders List</span>
              </div>

              <div className="overflow-hidden overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <div className="min-w-fit">
                      <div className=" grid grid-cols-[100px_120px_180px_120px_120px_120px_120px_150px_100px_150px] gap-2 bg-gray-100 text-gray-600 text-sm font-medium px-3 py-2 ">
                          <div>Order ID</div>
                          <div>Customer</div>
                          <div>Email</div>
                          <div>Phone</div>
                          <div className="">Items</div>
                          <div className="">Total</div>
                          <div>Status</div>
                          <div>Payment</div>
                          <div>Date</div>
                          <div className="text-center">Action</div>
                      </div>

                      {loading ? (
                          <div className="p-6 text-center text-gray-500">Loading…</div>
                      ) : empty ? (
                          <div className="p-10 text-center text-gray-400">
                              <div className="text-4xl mb-2">🛒</div>
                              No Orders Found
                          </div>
                      ) : (
                          orders.map((o) => (
                              <div key={o._id} className="min-w-full grid grid-cols-[100px_120px_180px_120px_120px_120px_120px_150px_100px_150px] gap-2 px-3 py-2 border-t text-sm items-center">
                                  <div className="truncate">#{o.shortId || o._id?.slice(-6)}</div>
                                  <div className="truncate">
                                      {o.user?.firstName && o.user?.secondName ? `${o.user.firstName} ${o.user.secondName}` : "—"}
                                  </div>
                                  <div className="truncate">{o.user?.email || "—"}</div>
                                  <div className="truncate">{o.shippingAddress?.phone || "—"}</div>
                                  <div className=" truncate">{o.cartItems?.length ?? 0}</div>
                                  <div className="truncate">${(o.totalOrderPrice ?? 0).toFixed(2)}</div>
                                  <div className="capitalize">
                                      <span
                                          className={`px-2 py-1 rounded-full text-white text-center text-xs font-medium ${
                                              getOrderStatus(o) === "delivered" ? "bg-green-500" : getOrderStatus(o) === "paid" ? "bg-blue-500" : "bg-yellow-500"
                                          }`}>
                                          {getOrderStatus(o)}
                                      </span>
                                  </div>
                                  <div className="capitalize flex items-center ">
                                      <span
                                          className={`flex items-center gap-1 px-2 py-1 rounded-full  text-xs font-semibold ${
                                              o.paymentMethodType === "card" ? "text-emerald-500" : o.paymentMethodType === "cash" ? "text-amber-600" : "text-slate-400"
                                          }`}>
                                          <span className="text-base leading-none flex items-center ">
                                              {o.paymentMethodType === "card" ? (
                                                  <FaRegCreditCard size={15} color="#22c55e" />
                                              ) : o.paymentMethodType === "cash" ? (
                                                  <FaMoneyBillWaveAlt size={15} color="#d97706" />
                                              ) : (
                                                  "❔"
                                              )}
                                          </span>
                                          <span className="capitalize">{o.paymentMethodType}</span>
                                      </span>
                                  </div>

                                  <div>{fmtDate(o.createdAt || Date.now())}</div>
                                  <div className="flex justify-center gap-2">
                                      <Link to={`/admin/orders/${o._id}`} className="px-2 py-1 rounded-md bg-blue-600/10 text-blue-600 hover:bg-blue-600/20" title="View">
                                          <FaSearch size={16} />
                                      </Link>

                                      <button onClick={() => updateStatus(o)} className="cursor-pointer px-2 py-1 rounded border bg-white text-sm" title="Update Status">
                                          Change
                                      </button>
                                  </div>
                              </div>
                          ))
                      )}
                  </div>
              </div>

              {/* Pagination */}
              <Pagination page={page} pagesCount={pages} setPage={setPage} />
          </div>
      </div>
  );
}
