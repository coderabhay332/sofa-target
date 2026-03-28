import Image from 'next/image';
import { ArrowUpRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-8 py-10 flex flex-col items-center justify-center text-center">
      {/* Headline */}
      <h1 className="text-5xl md:text-[68px] font-sans font-medium tracking-tight leading-[1.05] text-stone-900 mb-16 max-w-[950px] mx-auto">
        Transform{' '}
        <span className="inline-flex items-center align-middle mx-1.5 bg-[#dcd5c9] rounded-full overflow-hidden h-[50px] md:h-[70px] w-[50px] md:w-[70px] relative">
          <Image src="https://images.unsplash.com/photo-1592078615290-033ee584e267?w=150&q=80" alt="Small Chair" fill className="object-cover scale-150 transform origin-center" />
        </span>{' '}
        Space with<br />
        <span className="inline-flex items-center align-middle mx-2 bg-stone-200 rounded-full overflow-hidden h-[50px] md:h-[70px] w-[130px] md:w-[170px] relative">
          <Image src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80" alt="Small Sofa" fill className="object-cover" />
        </span>{' '}
        Sustainable Furniture
      </h1>

      {/* Main Image Grid / Composition */}
      <div className="relative w-full aspect-[2/1] md:aspect-[2.3/1] max-h-[600px] mt-4 flex flex-col md:flex-row justify-between gap-6">

        {/* Left Side: Main Large Image & overlapping elements */}
        <div className="relative w-full md:w-[70%] h-[350px] md:h-full rounded-[40px] md:rounded-[50px] overflow-hidden bg-stone-200">
          <Image
            src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNvZmF8ZW58MHx8MHx8fDA%3D"
            alt="Main Light Blue Sofa"
            fill
            className="object-cover"
            priority
          />

          {/* Top Left Cutout Container */}
          <div className="hidden md:flex absolute top-0 left-0 bg-stone-50 rounded-br-[64px] pr-10 pb-10 pt-4 pl-4">
            {/* Inverse inner corner shadows */}
            <div className="absolute top-0 -right-12 w-12 h-12 bg-transparent rounded-tl-[48px] shadow-[-20px_-20px_0_20px_#fafaf9]"></div>
            <div className="absolute -bottom-12 left-0 w-12 h-12 bg-transparent rounded-tl-[48px] shadow-[-20px_-20px_0_20px_#fafaf9]"></div>

            {/* Check reviews card */}
            <div className="bg-white rounded-full py-2.5 px-4 flex items-center gap-4 relative z-10 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.06)] border border-black/[0.04]">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                ].map((src, i) => (
                  <img key={i} src={src} className="w-[36px] h-[36px] rounded-full border-[2.5px] border-white object-cover relative z-20" alt={`avatar-${i}`} />
                ))}
                <div className="w-[36px] h-[36px] rounded-full border-[2.5px] border-white bg-[#1c1a19] text-white flex items-center justify-center text-[10px] font-bold relative z-10">+12k</div>
              </div>
              <div className="text-left text-[12px] leading-[1.15] pr-2">
                <p className="font-semibold text-stone-900">Check</p>
                <p className="font-semibold text-stone-900">reviews</p>
              </div>
            </div>
          </div>

          {/* Bottom Right Cutout Container */}
          <div className="absolute bottom-0 right-0 bg-stone-50 rounded-tl-[64px] pl-10 pt-10 pb-4 pr-4">
            {/* Inverse inner corner shadows */}
            <div className="absolute bottom-0 -left-12 w-12 h-12 bg-transparent rounded-br-[48px] shadow-[20px_20px_0_20px_#fafaf9]"></div>
            <div className="absolute -top-12 right-0 w-12 h-12 bg-transparent rounded-br-[48px] shadow-[20px_20px_0_20px_#fafaf9]"></div>

            {/* Shop Now button */}
            <button className="bg-[#1c1a19] group text-white rounded-full pl-7 pr-2.5 py-2.5 flex items-center gap-6 hover:bg-black transition-colors shadow-xl relative z-10">
              <span className="font-medium text-[15px]">Shop Now</span>
              <div className="bg-white text-stone-900 p-3 rounded-full group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-[18px] h-[18px] stroke-[2.5]" />
              </div>
            </button>
          </div>
        </div>

        {/* Right Side: Two floating cards */}
        <div className="w-full md:w-[30%] flex flex-col gap-6 h-full">
          {/* Top Card (Muffin) */}
          <div className="flex-1 bg-white rounded-[40px] p-2.5 flex flex-col relative overflow-hidden group hover:shadow-lg transition-all duration-300 border border-stone-100/50">
            <div className="flex-1 relative rounded-[32px] overflow-hidden bg-stone-100 flex items-center justify-center p-4">
              <Image src="https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Muffin Chair" fill className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />

              {/* Color Dots */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                <div className="w-3 h-3 rounded-full border border-white bg-[#55c7b3] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full border border-white bg-[#c08d4b] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full border border-white bg-[#7c9a9d] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full border border-white bg-[#6b6967] shadow-sm"></div>
              </div>
            </div>
            <div className="flex justify-between items-center px-4 pt-3 pb-2 bg-white">
              <div>
                <h3 className="font-semibold text-stone-900 text-[14px]">Muffin Chair</h3>
                <div className="flex text-[#efc73d] gap-[2px] mt-1">
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current text-stone-200" />
                </div>
              </div>
              <span className="font-bold text-[14px] text-stone-900">$126.00</span>
            </div>
          </div>

          {/* Bottom Card (Elite) */}
          <div className="flex-1 bg-white rounded-[40px] p-2.5 flex flex-col relative overflow-hidden group hover:shadow-lg transition-all duration-300 border border-stone-100/50">
            <div className="flex-1 relative rounded-[32px] overflow-hidden bg-[#e0dcd9] flex items-center justify-center p-4">
              <Image src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Elite Chair" fill className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700" />

              {/* Color Dots */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                <div className="w-3 h-3 rounded-full border border-white bg-[#5fe2b7] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full border border-white bg-[#c7913e] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full border border-white bg-[#847b85] shadow-sm"></div>
                <div className="w-3 h-3 rounded-full border border-white bg-[#e0c457] shadow-sm"></div>
              </div>
            </div>
            <div className="flex justify-between items-center px-4 pt-3 pb-2 bg-white">
              <div>
                <h3 className="font-semibold text-stone-900 text-[14px]">Elite Chair</h3>
                <div className="flex text-[#efc73d] gap-[2px] mt-1">
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current" />
                  <Star className="w-2.5 h-2.5 fill-current text-stone-200" />
                  <Star className="w-2.5 h-2.5 fill-current text-stone-200" />
                </div>
              </div>
              <span className="font-bold text-[14px] text-stone-900">$150.00</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
