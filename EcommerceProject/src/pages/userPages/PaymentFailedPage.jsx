// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
export default function PaymentFailedPage() {
 
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200 -to-b from-blue-400 to-blue-600 p-4 font-header">
            <motion.div
                className="bg-white rounded-2xl shadow-xl text-center p-10 max-w-md w-full"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}>
                {/* Icon */}
                <motion.div
                    className="flex justify-center items-center mx-auto mb-6 w-24 h-24 bg-red-100 rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}>
                    <AlertTriangle className="text-red-600 w-14 h-14" />
                </motion.div>

                {/* Title */}
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">Payment Failed</h2>

                {/* Message */}
                <p className="text-gray-500 mb-8">Something went wrong while processing your payment. Please try again or contact support if the issue persists.</p>

                {/* Button */}
                <Link to="/CartPage" className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors">
                    Try Again
                </Link>
            </motion.div>
        </div>
    );
}
