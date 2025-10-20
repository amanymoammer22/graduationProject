
export default function StoryTwo() {
return (
    <div className="card flex flex-col lg:flex-row justify-between [font-family:var(--header-font)] p-6 md:p-12 mx-auto gap-10">
        <div className="w-full lg:w-1/2 xl:w-2/5 ">
            <figure>
                <img className="rounded-[30px] md:rounded-[60px] w-full object-cover" src="/imgsAbout/storyTwo.jpg" alt="Album" />
            </figure>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col items-start gap-5 md:gap-7">
            <h1 className="card-title text-2xl md:text-3xl">Traditional Techniques</h1>

            <p className="text-base md:text-lg text-[#000000d4] leading-relaxed font-light">
                Palestinian artisans employ techniques refined over centuries. Embroidery (tatreez) uses precise cross-stitch methods with silk or cotton threads on linen or canvas. Each stitch
                placement follows traditional patterns that carry symbolic meaning.
            </p>

            <p className="text-base md:text-lg text-[#000000d4] leading-tight font-light">
                Pottery making involves hand-throwing clay on wheels, often using the same clay sources for generations. Glassblowing, particularly in Hebron, dates back to Roman times, with
                techniques virtually unchanged for centuries.
            </p>

            <div className="flex items-center space-x-3 md:space-x-[15px]">
                <div className="w-[40px] md:w-[50px] h-[2px] bg-[var(--MainColor)]"></div>
                <h2 className="text-base md:text-lg text-[#000000d4] leading-tight font-bold">"The hands remember what the mind forgets."</h2>
            </div>
        </div>
    </div>
);

}

