import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";

export default function StoryHome() {
    return (
        <div className="w-full  mx-auto p-6 md:p-12 font-header bg-[var(--bgStory)]">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center bg-white border rounded-2xl shadow-md gap-10 lg:gap-16 p-6 md:p-10">
                <div className="w-full lg:w-1/2 xl:w-2/5 ">
                    <figure>
                        <img className="w-full h-[300px] sm:h-[370px] lg:h-[400px] object-cover rounded-[20px] md:rounded-[40px]" src="/imageHome/story.jpg" alt="Album" />
                    </figure>
                </div>

                <div className="w-full lg:w-3/5 flex flex-col justify-center gap-3 text-center lg:text-left">
                    <h1 className="text-3xl  lg:text-4xl font-extrabold leading-snug max-w-xl mx-auto lg:mx-0">The Story of Palestinian Craftsmanship</h1>

                    <p className="text-sm sm:text-base md:text-lg text-[#000000d4] leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
                        For centuries, Palestinian artisans have preserved their cultural heritage through intricate craftsmanship passed down through generations. Each piece tells a story of
                        resilience, tradition, and artistic excellence.
                    </p>

                    <p className="text-sm sm:text-base md:text-lg text-[#000000d4] leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
                        Our mission is to support these artisans by bringing their authentic creations to a global audience, helping preserve traditional techniques while providing sustainable
                        livelihoods for craftspeople and their families.
                    </p>

                    <div className="flex justify-center lg:justify-start">
                        <Link to="/about">
                            <Button value="Learn More" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );

};


