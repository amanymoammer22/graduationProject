//story 1
export default function Story() {
  return (
      <div className="card lg:card-side flex flex-col lg:flex-row justify-between [font-family:var(--header-font)] p-6 md:p-12 m-auto">
          <div className="w-full lg:w-1/2 flex flex-col items-start gap-5 md:gap-7 ">
              <h1 className="card-title text-2xl md:text-3xl "> Historical Significance </h1>
              <p className="text-base md:text-lg text-[#000000d4] leading-relaxed font-light">
                  Palestinian crafts date back thousands of years, with archaeological evidence showing similar patterns and techniques used since ancient Canaanite times. These crafts have survived
                  through centuries of cultural exchange, adaptation, and resilience.
              </p>
              <p className="text-base md:text-lg  text-[#000000d4] leading-tight font-light">
                  Each region developed distinctive styles influenced by local materials, geography, and historical events. The preservation of these techniques represents not just artistic{" "}
                  expression, but the continuation of cultural identity through generations.
              </p>
              <div className=" flex items-center space-x-3 md:space-x-[15px] ">
                  <div className="w-[40px] md:w-[50px] h-[2px] bg-[var(--MainColor)]"></div>
                  <h2 className=" text-base md:text-lg text-[#000000d4] leading-tight font-bold">"Our crafts carry the memories and stories of our ancestors."</h2>
              </div>
          </div>
          <div className="w-full lg:w-1/2 xl:w-2/5 mt-3 sm:mt-5 lg:mt-0  ">
              <figure>
                  <img className="rounded-[25px] md:rounded-[60px] w-full object-cover" src="/imgsAbout/story1.jpg " alt="Album" />
              </figure>
          </div>
      </div>
  );
}
