import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaShoppingBag, FaTrashAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import ProductItem from "./ProductItem";
import AddProduct from "./AddProduct";
import { backendUrlApi } from "../../store";
import useAuth from "../../Auth/useAuth";
import Pagination from "./Pagination";
import SearchProd from "../userPages/products/SearchProd";

export default function Products() {
    const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
    const [editProduct, setEditProduct] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [keyword, setKeyword] = useState("");
     const [confirmDelete, setConfirmDelete] = useState(null);
    
    
    const fetchProducts = async (currentPage = 1 ) => {
        if (!token) return;
        try {
            const config = {
                headers: { Authorization: `Bearer ${token}` },
            };
            setLoading(true);
            const params = new URLSearchParams();
            params.append("page", currentPage);
            params.append("limit", 8);
            if (keyword) params.append("keyword", keyword);
            const res = await axios.get(`${backendUrlApi}api/v1/products?${params.toString()}` , config); ;
           setProducts(res.data.data); 
          setPages(res.data.paginationResult?.numberOfPages || 1);
          setPage(currentPage);
        } catch (err) {
            console.error("Error fetching products:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts(page);
    }, [page , keyword]);

    const onDelete = (id) => {
        setConfirmDelete(id);
    };

    const handleConfirmDelete = async () => {
        try {
            await axios.delete(`${backendUrlApi}api/v1/products/${confirmDelete}` ,{
                headers: { Authorization: `Bearer ${token}` },
            });
            setProducts((prev) => prev.filter((p) => p._id !== confirmDelete));
            toast.success("✅ Product deleted successfully!");
        } catch {
            toast.error("❌ Failed to delete!");
        } finally {
            setConfirmDelete(null);
        }
    };

  const fmtDate = (d) =>
    new Date(d).toLocaleDateString(undefined, {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

  return (
      <div className="p-4 md:p-6 bg-[var(--gb-cart)] min-h-screen  font-header">
          {/* Header + Add */}
          <div className="flex md:items-center mb-4 p-6 md:p-4 bg-white rounded-2xl md:flex-row flex-col justify-between">
              <h2 className="text-3xl font-extrabold text-black">Manage Products</h2>
              {/* search */}
              <div className="w-full md:w-1/2 mx-auto ">
                  <SearchProd
                      setKeyword={(value) => {
                          setKeyword(value);
                          setPage(1);
                      }}
                  />
              </div>

              <button onClick={() => setShowAddModal(true)} className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-lg px-4 py-2 rounded-lg shadow-sm">
                  + Add Product
              </button>
          </div>

          {/* Card */}
          <div className="rounded-2xl bg-white/70 shadow-sm p-8 md:p-4">
              <div className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                  <span>
                      <FaShoppingBag />
                  </span>
                  <span>Products List</span>
              </div>

              {/* Table */}
              <div className="overflow-hidden overflow-x-auto rounded-xl border border-gray-200 bg-white">
                  <div className="min-w-fit">
                      <div className="min-w-[600px] grid grid-cols-[50px_120px_80px_100px_100px_100px] sm:grid-cols-6 gap-2 bg-gray-100 text-gray-600 text-sm font-medium px-3 py-2">
                          <div className="col-span-1">ID</div>
                          <div className="col-span-2">Image</div>
                          <div className="col-span-1">Price</div>
                          <div className="col-span-1  ">Created</div>
                          <div className="col-span-1 text-center">Actions</div>
                      </div>

                      {loading ? (
                          <div className="p-6 text-center text-gray-500">Loading…</div>
                      ) : products.length === 0 ? (
                          <div className="p-6 text-center text-gray-400">No products found</div>
                      ) : (
                          products.map((p, index) => (
                              <div key={p._id} className="min-w-full grid grid-cols-[50px_120px_80px_100px_100px_100px] sm:grid-cols-6  gap-2 px-3 py-2 border-t min-h-[50px] text-sm items-center">
                                  <div className="col-span-1"> {(page - 1) * 8 + (index + 1)}</div>

                                  <div className="col-span-2 flex items-center gap-3 truncate">
                                      <img src={`${backendUrlApi}Product/${p.imageCover}`} alt="product" className="w-16 h-20 rounded-lg object-cover border" />
                                      <div className="truncate text-gray-700">{p.title || "—"}</div>
                                  </div>

                                  <div className="col-span-1">{(p.price ?? 0).toFixed(2)}$</div>
                                  <div className="col-span-1">{fmtDate(p.createdAt || Date.now())}</div>

                                  <div className="col-span-1 flex justify-center gap-4">
                                      <button
                                          title="Edit"
                                          onClick={() => setEditProduct(p)} //
                                          className="p-2 rounded-md bg-blue-600/10 text-blue-600 hover:bg-blue-600/20">
                                          <FaEdit size={20} />
                                      </button>
                                      {editProduct && <ProductItem product={editProduct} setProducts={setProducts} onClose={() => setEditProduct(null)} />}

                                      <button title="Delete" onClick={() => onDelete(p._id)} className="p-2 rounded-md bg-rose-600/10 text-rose-600 hover:bg-rose-600/20">
                                          <FaTrashAlt size={16} />
                                      </button>
                                  </div>

                                  {showAddModal && <AddProduct onClose={() => setShowAddModal(false)} onProductAdded={(newProduct) => setProducts((prev) => [...prev, newProduct])} />}
                              </div>
                          ))
                      )}

                      {confirmDelete && (
                          <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
                              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                                  <p className="text-gray-700 mb-4">Are you sure you want to delete this product?</p>
                                  <div className="flex justify-center gap-4">
                                      <button onClick={handleConfirmDelete} className="bg-red-600 text-white px-4 py-2 rounded">
                                          Yes, Delete
                                      </button>
                                      <button onClick={() => setConfirmDelete(null)} className="bg-gray-300 px-4 py-2 rounded">
                                          Cancel
                                      </button>
                                  </div>
                              </div>
                          </div>
                      )}
                  </div>
              </div>

              {/* Pagination */}
              <Pagination page={page} pagesCount={pages} setPage={setPage} />
          </div>
      </div>
  );
}

