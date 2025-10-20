
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css"; import "swiper/css/pagination";
import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";
export default function SwiperCol() {
 
  const swImages = [
      { img: "sw1.jpg", name: "Traditional Dresses Collection", price: 120 },
      { img: "sw2.jpg", name: "Hoodes Collection", price: 80 },
      { img: "sw3.jpg", name: "Caultural accessories Collection", price: 45 },
      { img: "sw4.jpg", name: "Hoodes Collection", price: 30 },
      { img: "sw5.jpg", name: "Traditional Dresses Collection", price: 150 },
      { img: "sw6.png", name: "Caultural accessories Collection", price: 60 },
  ];
    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-14 py-8 overflow-hidden box-border ">
            <Swiper
                modules={[Autoplay, Pagination]}
                loop={true}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 2, spaceBetween: 20 },
                    1024: { slidesPerView: 4, spaceBetween: 30 },
                }}
                className="rounded-xl w-full [font-family:var(--header-font)]"
                style={{ boxSizing: "border-box" }}>
                {swImages.map((item, i) => (
                    <SwiperSlide key={i}>
                        <div className="w-full max-w-sm mx-auto flex flex-col items-center bg-[var(--gb-cart)] rounded-xl shadow-md box-border">
                            <div className="w-full h-48 sm:h-52 lg:h-60 overflow-hidden rounded-2xl mb-3 ">
                                <img
                                    src={`/imageHome/${item.img}`}
                                    alt="Product"
                                    className="w-full h-full object-cover object-top select-none block"
                                    draggable="false"
                                    onDragStart={(e) => e.preventDefault()}
                                />
                            </div>
                            <div className="p-2 flex flex-col gap-2 ">
                                <h1 className=" text-[15px] font-semibold">{item.name}</h1>
                                <p>${item.price}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="flex items-center justify-center mt-6">
                <Link to="/product">
                    <Button value="View All" />
                </Link>
            </div>
        </div>
    );
}
