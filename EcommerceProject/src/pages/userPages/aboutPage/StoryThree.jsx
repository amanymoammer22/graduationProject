
export default function StoryThree() {
  return (
      <div className="card lg:card-side flex flex-col lg:flex-row justify-between [font-family:var(--header-font)] p-6 md:p-12 m-auto">
          <div className="w-full lg:w-1/2 flex flex-col items-start gap-5 md:gap-7">
              <h1 className="card-title text-2xl md:text-3xl "> Regional Variations</h1>
              <p className="text-base md:text-lg text-[#000000d4] leading-relaxed font-light">
                  Palestinian crafts exhibit distinct regional characteristics. Jerusalem embroidery features densely packed stitches in rich reds and purples, while Gaza patterns use bright blues and
                  greens with more open spacing.
              </p>
              <p className="text-base md:text-lg  text-[#000000d4] leading-tight font-light">
                  Hebron is renowned for its glass production in distinctive blue hues and ceramic pottery. Bethlehem specializes in mother-of-pearl inlay work and olive wood carving. These regional
                  differences reflect local cultural influences and available materials.
              </p>
              <div className=" flex items-center space-x-3 md:space-x-[15px] ">
                  <div className="w-[40px] md:w-[50px] h-[2px] bg-[var(--MainColor)]"></div>
                  <h2 className=" text-base md:text-lg text-[#000000d4] leading-tight font-bold">"Each village tells its story through its unique patterns."</h2>
              </div>
          </div>
          <div className="w-full lg:w-1/2 xl:w-2/5 mt-3 sm:mt-5 lg:mt-0">
              <figure className="">
                  <img className="rounded-[25px] md:rounded-[60px] w-full object-cover" src="/imgsAbout/storyThree.jpg " alt="Album" />
              </figure>
          </div>
      </div>
  );
}
