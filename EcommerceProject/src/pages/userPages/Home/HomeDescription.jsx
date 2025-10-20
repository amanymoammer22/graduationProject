import SwiperCol from "./SwiperCol";
import SwiperHome from "./SwiperHome";

export default function HomeDescription() {
  return (
      <div className="flex flex-col items-center bg-white h-fit p-8 gap-2 text-center  font-header">
          <h1 className="text-4xl font-bold  text-black]">Explore Our Collections</h1>
          <p className="text-lg text-[#000000d4] leading-tight font-light">
              Discover the rich cultural heritage of Palestine through our carefully curated collections of authentic handcrafted products.{" "}
          </p>
          <SwiperHome />
          <SwiperCol />
      </div>
  );
}
