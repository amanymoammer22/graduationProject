import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";
export default function Hero() {
    return (
        <div className="px-4 sm:px-6 lg:px-14 mx-auto font-header h-[550px]">
            <div className="text-black max-w-2xl p-6 md:p-12    ">
                <h1 className="lg:text-6xl sm:text-5xl font-bold mb-3 leading-tight">
                    Discover Palestinian <br /> Hiritage Treasures
                </h1>
                <p className="md:text-xl text-[15px] leading-tight  text-black/80 ">Discover centuries of tradition, artistry, and cultural significance behind every handcrafted piece.</p>
            </div>
            <div className="flex gap-4 p-6 md:p-12 ">
                <Link to="/product">
                    <Button value="Shop Now" />{" "}
                </Link>
                <Link
                    to="/about"
                    className="flex items-center justify-center gap-3 
                    w-[150px] sm:w-[180px] lg:w-[200px] h-[50px] sm:h-[55px] lg:h-[60px] py-2 px-4 bg-transparent text-black
                    text-base sm:text-lg lg:text-2xl font-normal rounded-[10px] transition duration-300 
                    hover:bg-[var(--MainColor)] hover:border-[var(--MainColor)] hover:text-white border-2 border-black">
                    Learn More
                </Link>
            </div>
        </div>
    );
}
