import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { getDiscountSettings } from "../../../store/settingsDescountApi";

export default function DiscountPopup() {
    const [storeSettings, setStoreSettings] = useState(null);
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        const fetchDiscount = async () => {
            try {
                const data = await getDiscountSettings();
                if (data?.isDiscountActive) {
                    setStoreSettings(data);
                    setShowPopup(true); 
                }
            } catch (err) {
                console.error("Failed to load discount settings", err);
            }
        };
        fetchDiscount();
    }, []);

    return (
        <AnimatePresence>
            {showPopup && storeSettings && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full fixed inset-0 bg-white/60 bg-opacity-40 flex justify-center items-center z-50">
                    <motion.div
                        initial={{ scale: 0.8, y: -50 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-white rounded-2xl shadow-xl p-6 text-center max-w-sm mx-auto">
                        <h2 className="text-2xl font-bold text-yellow-600 mb-3">🎉 Special Offer!</h2>
                        <p className="text-gray-800 text-md mb-4">
                            Get <span className="font-bold text-yellow-700">{storeSettings.discountPercent}% OFF</span> on orders over{" "}
                            <span className="font-bold text-yellow-700">${storeSettings.minDiscountTotal}</span>!
                        </p>
                        <button onClick={() => setShowPopup(false)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-full font-medium transition">
                            Got it!
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
