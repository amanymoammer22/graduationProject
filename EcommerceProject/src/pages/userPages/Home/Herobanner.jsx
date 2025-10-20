import Hero from './Hero'
export default function Herobanner() {
  return (
      <div className="font-header mx-auto relative w-full h-full bg-cover bg-center bg-[url('/imageHome/hero.jpg')] pt-24">
          <Hero />
      </div>
  );
}
