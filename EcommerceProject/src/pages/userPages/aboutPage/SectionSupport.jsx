import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";

export default function SectionSupport() {
    return (
        <div className="m-5 min-h-[350px] sm:min-h-[400px] lg:h-[480px]  mx-auto px-4 sm:px-6 lg:px-8 py-[30px] flex items-center justify-center bg-[url('/imgsAbout/supportImg.jpg')] bg-cover bg-center  font-header">
            <div className="w-full lg:max-w-[900px] flex flex-col gap-4 items-center justify-center text-center p-6 sm:p-10 bg-white/85 rounded-[30px] sm:rounded-[40px] lg:rounded-[50px]">
                <h1 className="text-xl sm:text-3xl lg:text-4xl font-medium text-black">Support Palestinian Heritage</h1>
                <p className="text-sm sm:text-base lg:text-xl text-[#000000ab] leading-relaxed font-light">
                    Every purchase directly supports artisans and their communities while helping preserve centuries of cultural heritage. Browse our collections and bring a piece of Palestinian
                    tradition into your home.
                </p>
                <Link to="/product">
                    <Button value="Shop Now" />
                </Link>
            </div>
        </div>
    );
}
