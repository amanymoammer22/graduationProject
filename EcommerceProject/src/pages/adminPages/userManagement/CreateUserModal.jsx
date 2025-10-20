import React, { useState } from "react";
import axios from "axios";
import { backendUrlApi } from "../../../store";
import useAuth from "../../../Auth/useAuth";
import toast from "react-hot-toast";


function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-xl mx-4 p-6 z-10">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button className="text-gray-500" onClick={onClose}>✕</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function CreateUserModal({ open, onClose, onCreated }) {

  const emptyForm = {
    firstName: "",
    secondName: "",
    email: "",
    phone: "",
    role: "user",
    password: "",
    passwordConfirm: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  async function handleCreate(e) {
    e.preventDefault();
    try {
      setLoading(true);
      const body = { ...form };
      const res = await axios.post(`${backendUrlApi}api/v1/users`, body,
        {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User created successfully!");
      setForm(emptyForm);
      onClose();       
      if (onCreated) onCreated(res.data); 
    } catch (err) {
      alert(err.response?.data?.message || err.message || "Create failed");
      toast.error(err.response?.data?.message || err.message || "Create failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Create new user">
      <form onSubmit={handleCreate} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <input
            required
            placeholder="First name"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
            className="border px-3 py-2 rounded"
          />
          <input
            placeholder="Second name"
            value={form.secondName}
            onChange={(e) => setForm({ ...form, secondName: e.target.value })}
            className="border px-3 py-2 rounded"
          />
        </div>

        <input
          required
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border px-3 py-2 rounded w-full"
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border px-3 py-2 rounded w-full"
        />

        <div className="flex gap-3">
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="border px-3 py-2 rounded"
          >
            <option>user</option>
            <option>Admin</option>
          </select>
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="border px-3 py-2 rounded flex-1"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={form.passwordConfirm}
            onChange={(e) => setForm({ ...form, passwordConfirm: e.target.value })}
            className="border px-3 py-2 rounded flex-1"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

