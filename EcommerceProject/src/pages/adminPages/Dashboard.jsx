import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingBag } from "react-icons/fa";
import { backendUrlApi } from "../../store";
import useAuth from "../../Auth/useAuth";

export default function Dashboard() {
   const { token } = useAuth();
   
    function StatCard({ icon, value, label, color }) {
        return (
            <div className="flex items-center gap-3 rounded-xl bg-white/60 shadow-sm px-4 py-3  font-header">
                <div className={`w-10 h-10 rounded-full grid place-items-center text-white ${color}`}>{icon}</div>
                <div>
                    <div className="text-xl font-bold leading-tight">{value}</div>
                    <div className="text-sm text-gray-500">{label}</div>
                </div>
            </div>
        );
    }

    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ products: 0, totalOrders: 0, pendingOrders: 0, revenue: 0 });
    const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
      
       if (!token) return;
      const fetchData = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${token}` },
                };

                const [ordersRes, productsRes] = await Promise.all([axios.get(`${backendUrlApi}api/v1/orders`, config), axios.get(`${backendUrlApi}api/v1/products`, config)]);
                const orders = ordersRes.data.data || [];
                const products = productsRes.data.data || [];
                const totalOrders = orders.length;
                const pendingOrders = orders.filter((o) => !o.isDelivered).length;
                const revenue = orders.filter((o) => o.isPaid).reduce((sum, o) => sum + o.totalOrderPrice, 0);

                setStats({
                    totalOrders,
                    pendingOrders,
                    revenue,
                    products: products.length,
                });
                const recent = orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
                setRecentOrders(recent);
            } catch (err) {
                console.error("Failed to fetch dashboard data", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
  }, []);
    
      const getOrderStatus = (o) => {
          if (o.isDelivered) return "delivered";
          if (o.isPaid) return "paid";
          return "pending";
      };

    return (
        <div className="p-10 md:p-6 bg-[var(--gb-cart)] min-h-screen  font-header">
            <div className="rounded-xl bg-white/60 px-4 py-3 mb-5 sm:flex sm:flex-row flex-col justify-between items-center shadow-sm">
                <h2 className="text-3xl font-extrabold text-black">Dashboard</h2>
                <span className="text-sm text-gray-500">welcome, Admin!</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <StatCard icon={<span className="text-xl">🧵</span>} value={stats.products} label="Total Products" color="bg-orange-400" />
                <StatCard icon={<FaShoppingBag size={20} />} value={stats.totalOrders} label="Total Orders" color="bg-green-500" />
                <StatCard icon={<span className="text-xl">📦</span>} value={stats.pendingOrders} label="Pending Orders" color="bg-purple-500" />
                <StatCard icon={<span className="text-xl">💳</span>} value={`${stats.revenue.toFixed(2)} $`} label="Total Revenue" color="bg-sky-500" />
            </div>
            <div className="rounded-xl bg-white/70 shadow-sm p-4">
                <div className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                    <span className="text-lg">📋</span>
                    <span>Recent Orders</span>
                </div>

                <div className="overflow-hidden overflow-x-auto rounded-lg border border-gray-200 bg-white">
                    <div className="min-w-fit">
                        <div className="min-w-[700px] grid grid-cols-[150px_150px_150px_150px_150px] gap-2 bg-gray-100 text-gray-600 text-sm font-medium px-3 py-2">
                            <div>Order ID</div>
                            <div>Customer</div>
                            <div>Amount</div>
                            <div>Status</div>
                            <div>Date</div>
                        </div>

                        {loading ? (
                            <div className="p-6 text-center text-gray-500">Loading…</div>
                        ) : recentOrders.length === 0 ? (
                            <div className="p-6 text-center text-gray-400">No orders found</div>
                        ) : (
                            recentOrders.map((o) => (
                                <div key={o._id} className="min-w-full  grid grid-cols-[150px_150px_150px_150px_150px] gap-2 px-3 py-2 border-t text-sm">
                                    <div className="truncate">#{o.shortId || o._id.slice(-6)}</div>
                                    <div className="truncate">{o.customer?.name || "—"}</div>
                                    <div>${(o.totalOrderPrice || 0).toFixed(2)}</div>
                                    <div className="capitalize">
                                        <span
                                            className={`px-2 py-1 rounded-full text-white text-center text-xs font-medium ${
                                                getOrderStatus(o) === "delivered" ? "bg-green-500" : getOrderStatus(o) === "paid" ? "bg-blue-500" : "bg-yellow-500"
                                            }`}>
                                            {getOrderStatus(o)}
                                        </span>
                                    </div>
                                    <div>{new Date(o.createdAt).toLocaleDateString()}</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="flex justify-center mt-4">
                    <a href="/admin/orders" className="px-5 py-2 rounded-lg bg-[var(--MainColor)] hover:bg-[var(--havericon)] text-white  transition">
                        View All Orders
                    </a>
                </div>
            </div>
        </div>
    );
}
