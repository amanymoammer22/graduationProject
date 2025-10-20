import { FaArrowDown, FaArrowLeft } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCategoryStore } from "../../../store/categoryStore";
import { useEffect } from "react";

export default function CategoryPageHeader() {
    const { categoryId } = useParams();
    const { categories, selectedCategory, setSelectedCategory, fetchCategories, loading } = useCategoryStore();
    const navigate = useNavigate();
    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    useEffect(() => {
        if (categoryId && categories.length > 0) {
            const found = categories.find((c) => c._id === categoryId);
            setSelectedCategory(found || null);
        }
    }, [categoryId, categories, setSelectedCategory]);

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        navigate(`/products/category/${cat._id}`);
    };

    return (
        <div
            className=" font-header flex flex-col lg:flex-row justify-between items-center 
                       px-4 sm:px-6 lg:px-14 py-6 
                       w-full h-auto lg:h-64 bg-cover bg-center 
                       shadow-md gap-6 mt-20"
            style={{
                backgroundImage: "url('/imgHeder.png')",
            }}>
            <div className="flex flex-col gap-6 text-center lg:text-left">
                {/* Back to Home */}
                <div>
                    <Link
                        to="/"
                        className="px-5 flex items-center justify-center lg:justify-start gap-2 
                                   text-gray-500 transition duration-300 
                                   hover:text-[var(--MainColor)]">
                        <FaArrowLeft size={20} />
                        Back to Home
                    </Link>
                </div>

                <div className="text-black">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold ">{selectedCategory ? selectedCategory.name : "All Products"}</h2>
                    <p className="text-base sm:text-lg md:text-xl mt-2 max-w-md sm:max-w-lg mx-auto lg:mx-0 ">Discover authentic Palestinian thobes with regional embroidery patterns and designs</p>
                </div>
            </div>

            {/* ⬇ Choose collection */}
            <div className="dropdown relative mt-4 lg:mt-0">
                <div tabIndex={0} role="button">
                    <button
                        className="flex gap-2 items-center
                                   bg-[var(--MainColor)] hover:bg-[var(--havericon)] 
                                   text-white border border-transparent hover:border-[var(--MainColor)]  
                                   px-5 py-2 rounded-xl shadow-lg transition text-lg sm:text-xl">
                        <FaArrowDown size={20} />
                        Choose collection
                    </button>
                </div>

                <ul
                    tabIndex={0}
                    className="dropdown-content absolute right-0 mt-2 
                               menu rounded-lg -z-40  w-52 sm:w-60 p-2 
                               shadow bg-[var(--gb-cart)] text-center">
                    {loading ? (
                        <li>
                            <span className="text-gray-400">Loading...</span>
                        </li>
                    ) : categories.length > 0 ? (
                        <>
                            <li>
                                <Link to="/product" className="block w-full py-2 hover:text-[var(--MainColor)]">
                                    All Products
                                </Link>
                            </li>
                            {categories.map((cat) => (
                                <li key={cat._id}>
                                    <button onClick={() => handleCategoryClick(cat)} className="block w-full py-2 hover:text-[var(--MainColor)] border-t">
                                        {cat.name}
                                    </button>
                                </li>
                            ))}
                        </>
                    ) : (
                        <li>
                            <span className="text-gray-400">No categories found</span>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
}
