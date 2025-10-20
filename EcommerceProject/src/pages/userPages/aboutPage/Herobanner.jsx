import Hero from './Hero'
export default function Herobanner() {
  return (
      <div className=" mx-auto relative w-full h-full bg-cover bg-center bg-[url('/imgsAbout/headerImg.jpg')]  font-header">
          <div className="absolute inset-0 bg-[var(--bgColor)]"></div>;
          <Hero />
      </div>
  );
}
