import images from "../../../data/gallery";
export default function Gallery() {
  return (
      <div className=" mx-auto px-4 sm:px-6 lg:px-14 py-[20px] lg:mx-12 m-7 font-header">
          <div className="h-fit desc flex flex-col gap-4 items-center text-center px-6 md:px-12 sm:px-10 font-extrabold">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">Craft Gallery</h1>
              <p className="text-sm sm:text-base lg:text-lg text-[#000000c2] leading-relaxed font-light w-full lg:w-2/3">
                  A visual journey through the world of Palestinian craftsmanship, showcasing artisans at work and the beauty of traditional techniques.
              </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 px-6 md:px-12 lg:p-0 mt-10">
              {images.map((img, index) => (
                  <div key={index} className="rounded-[40px] overflow-hidden aspect-square">
                      <img src={`/imgsAbout/${img}`} alt={`gallery-${index}`} className="w-full h-full object-cover" />
                  </div>
              ))}
          </div>
      </div>
  );
}
