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
            <div className="relative bg-white rounded-lg shadow-lg w-full max-w-xl mx-4 p-6 z-10">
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

export default function ResetPasswordModal({ open, onClose, user }) {
  const { token } = useAuth();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset() {
    if (!user?._id) return;
    try {
      setLoading(true);
        await axios.put(`${backendUrlApi}api/v1/users/changePassword/${user._id}`, { password }, { headers: { Authorization: `Bearer ${token}` } });
        toast.success("Password reset successfully!");
      setPassword("");
      onClose();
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
    <Modal open={open} onClose={onClose} title={`Reset Password for ${user?.firstName}`}>
      <div className="space-y-4">
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button type="button" onClick={handleReset} disabled={loading || !password} className="px-4 py-2 bg-yellow-500 text-white rounded">
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

