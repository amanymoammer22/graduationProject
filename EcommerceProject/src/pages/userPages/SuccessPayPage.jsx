import { CheckCircle2 } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function SuccessPayPage() {
   
  return (
      <div className="min-h-screen flex items-center justify-center bg-green-50 font-header">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }} className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-sm">
              <div className="flex justify-center mb-4">
                  <div className="bg-green-100 p-4 rounded-full">
                      <CheckCircle2 className="text-green-600 w-14 h-14" />
                  </div>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 ">Payment Successful 🎉</h2>
              <p className="text-gray-600 mb-6">Your payment has been successfully processed. You can now return to the homepage and discover new products.</p>

              <Link to="/" className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                  Continue Shopping
              </Link>
          </motion.div>
      </div>
  );
}

