
export default function StoryFour() {
return (
    <div className="card flex flex-col lg:flex-row justify-between [font-family:var(--header-font)] p-6 md:p-12 mx-auto gap-10">
        <div className="w-full lg:w-1/2 xl:w-2/5 ">
            <figure>
                <img className="rounded-[30px] md:rounded-[60px] w-full object-cover" src="/imgsAbout/storyFour.jpg" alt="Album" />
            </figure>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col items-start gap-5 md:gap-7">
            <h1 className="card-title text-2xl md:text-3xl">Sustainability Practices</h1>

            <p className="text-base md:text-lg text-[#000000d4] leading-relaxed font-light">
                Traditional Palestinian crafts inherently embrace sustainability through the use of natural, locally-sourced materials. Artisans use natural dyes from plants, minerals, and insects,
                while fabrics are often organic cotton or linen.
            </p>

            <p className="text-base md:text-lg text-[#000000d4] leading-tight font-light">
                Modern Palestinian craftspeople are reviving these traditional ecological practices while adapting them for contemporary markets. Many artisan cooperatives now focus on zero-waste
                production methods and recycling materials.
            </p>

            <div className="flex items-center space-x-3 md:space-x-[15px]">
                <div className="w-[40px] md:w-[50px] h-[2px] bg-[var(--MainColor)]"></div>
                <h2 className="text-base md:text-lg text-[#000000d4] leading-tight font-bold">"Sustainability isn't new to us—it's how we've always created."</h2>
            </div>
        </div>
    </div>
);
}
