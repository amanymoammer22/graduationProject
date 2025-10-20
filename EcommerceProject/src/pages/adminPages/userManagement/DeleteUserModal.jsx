import React, { useState } from "react";
import axios from "axios";
import useAuth from "../../../Auth/useAuth";
import { backendUrlApi } from "../../../store";
import toast from "react-hot-toast";

function Modal({ open, title, onClose, children }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>
            <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md mx-4 p-6 z-10">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <button className="text-gray-500" onClick={onClose}>
                        ✕
                    </button>
                </div>
                <div>{children}</div>
            </div>
        </div>
    );
}

export default function DeleteUserModal({ open, onClose, user, onDeleted }) {
    const { token } = useAuth();
    const [loading, setLoading] = useState(false);

    async function handleDelete() {
        if (!user?._id) return;
        try {
            setLoading(true);
            await axios.delete(`${backendUrlApi}api/v1/users/${user._id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("User deleted successfully!");
            onClose();
            if (onDeleted) onDeleted(user._id); 
            
        } catch (err) {
            toast.error(err.response?.data?.message || "Something went wrong", {
                duration: 2000,
                position: "top-center",
            });
        } finally {
            setLoading(false);
        }
    }

    return (
        <Modal open={open} onClose={onClose} title="Delete User">
            <div className="space-y-4">
                <p className="text-gray-700">
                    Are you sure you want to delete <strong>{user?.firstName}</strong>? This action cannot be undone.
                </p>
                <div className="flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
                        Cancel
                    </button>
                    <button type="button" onClick={handleDelete} disabled={loading} className="px-4 py-2 bg-red-600 text-white rounded">
                        {loading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </Modal>
    );
}
