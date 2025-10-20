
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCategoryStore } from "../../../store/categoryStore";

export default function SwiperHome() {
    const { categories, fetchCategories, setSelectedCategory } = useCategoryStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (categories.length === 0) fetchCategories();
    }, [categories, fetchCategories]);

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        console.log(cat.name);
        navigate(`/products/category/${cat._id}`);
    };

    if (!categories.length) {
        return (
            <div className="text-center py-10 text-gray-500 text-lg">
                Loading categories...
            </div>
        );
    }
const categoryImages = {
    "Traditional Dresses Collection": "/imageHome/col1.jpg",
    "Hoodes Collection" : "/imageHome/col2.jpg",
    "Caultural accessories Collection": "/imageHome/col3.jpg",
};

    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-14 py-8 overflow-hidden box-border">
            <div
                className="flex justify-between gap-5 md:flex-row flex-col rounded-xl w-full [font-family:var(--header-font)]"
                style={{ boxSizing: "border-box" }}>
                {categories.map((cat) => (
                    <div key={cat._id}>
                        <div className="w-full max-w-sm mx-auto flex flex-col items-center bg-[var(--gb-cart)] rounded-xl shadow-md box-border">
                            <div className="w-full h-48 sm:h-52 lg:h-60 overflow-hidden rounded-2xl mb-5">
                                <img
                                    src={categoryImages[cat.name] || "/images/default.jpg"}
                                    alt={cat.name}
                                    className="w-full h-full object-cover object-top select-none block"
                                    draggable="false"
                                    onDragStart={(e) => e.preventDefault()}
                                />
                            </div>
                            <div className="p-2 flex flex-col gap-2">
                                <h1 className="text-lg font-semibold">{cat.name}</h1>
                                <p className="text-sm sm:text-base text-gray-600 line-clamp-2">{cat.description || "Explore our collection of unique items."}</p>
                                <button onClick={() => handleCategoryClick(cat)} className="mb-2 flex items-center justify-center gap-2 text-[var(--MainColor)] font-extrabold text-xl hover:underline">
                                    Explore collection
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


