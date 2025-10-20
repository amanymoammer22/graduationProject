
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ProductPagination = ({ page, total, onChange }) => {
    return (
        <div className="w-full bg-[#e3e3d9] py-5 px-4 sm:px-6 md:px-8 mb-3 font-header">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Label */}
                <div className="text-2xl md:text-base text-[#222] sm:ml-10 font-medium">Showing products</div>

                {/* Pagination Controls */}
                <div className="flex items-center gap-2 sm:gap-3">
                    {/* Left arrow */}
                    <button
                        className="w-10 h-8 border border-[#222] bg-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={page === 1}
                        onClick={() => onChange(page - 1)}>
                        <FaArrowLeft size={18} />
                    </button>

                    {/* Page numbers */}
                    <div className="flex">
                        {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
                            <button
                                key={p}
                                className={`w-10 h-8 border border-[#222] bg-white flex items-center justify-center text-sm 
                                    ${p === page ? "bg-[#efefe8] font-bold" : ""} 
                                    ${p !== total ? "border-r-0" : ""}`}
                                onClick={() => onChange(p)}>
                                {p}
                            </button>
                        ))}
                    </div>

                    {/* Right arrow */}
                    <button
                        className="w-10 h-8 border border-[#222] bg-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={page === total}
                        onClick={() => onChange(page + 1)}>
                        <FaArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductPagination;
