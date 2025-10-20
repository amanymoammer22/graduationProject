import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrlApi } from "../../store";
import useAuth from "../../Auth/useAuth";

export default function Discount() {
  const [settings, setSettings] = useState({
    minDiscountTotal: 0,
    discountPercent: 0,
    isDiscountActive: false,
  });
  const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const { token } = useAuth();

  // Fetch current settings
  useEffect(() => {
    const fetchSettings = async () => {
      try {
          const { data } = await axios.get(`${backendUrlApi}api/v1/discount-settings`,
              {
                  headers: { Authorization: `Bearer ${token}` },
          });
        setSettings(data.data);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load settings.");
      }
    };
    fetchSettings();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Save updated settings
  const handleSave = async () => {
    setLoading(true);
    setMessage("");
    try {
      await axios.put(`${backendUrlApi}api/v1/discount-settings`, settings, {
                  headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Discount settings updated successfully ✅");
    } catch (err) {
      console.error(err);
      setMessage("Error saving settings ❌");
    }
    setLoading(false);
  };

  return (
      <div className="bg-[var(--gb-cart)] min-h-screen flex items-center justify-center  font-header">
          <div className="w-full max-w-md  bg-white shadow-xl rounded-2xl p-6">
              <h2 className="text-2xl font-semibold text-black mb-6 text-center">🏷️ Discount Settings</h2>

              <div className="space-y-4">
                  <div>
                      <label className="block text-gray-600 font-medium py-2">Minimum Cart Total ($)</label>
                      <input
                          type="number"
                          name="minDiscountTotal"
                          value={settings?.minDiscountTotal || 0}
                          onChange={handleChange}
                          className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
                      />
                  </div>

                  <div>
                      <label className="block text-gray-600 font-medium py-2">Discount Percentage (%)</label>
                      <input
                          type="number"
                          name="discountPercent"
                          value={settings?.discountPercent || 0}
                          onChange={handleChange}
                          className="w-full p-2 border rounded-lg focus:outline-none focus:ring"
                      />
                  </div>

                  <div className="flex items-center">
                      <input type="checkbox" name="isDiscountActive" checked={settings?.isDiscountActive || false} onChange={handleChange} className="mr-2 h-5 w-5" />
                      <label className="text-gray-700">Activate Discount</label>
                  </div>

                  <button
                      onClick={handleSave}
                      disabled={loading}
                      className={`w-full mt-4 py-2 rounded-lg text-white font-medium ${loading ? "bg-gray-400" : "bg-[var(--MainColor)] hover:bg-[var(--havericon)]"}`}>
                      {loading ? "Saving..." : "Save Settings"}
                  </button>

                  {message && <p className="text-center mt-4 font-medium text-gray-600">{message}</p>}
              </div>
          </div>
      </div>
  );
}

