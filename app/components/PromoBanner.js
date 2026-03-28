import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-8 py-16">
      <div className="relative w-full rounded-[40px] md:rounded-[60px] overflow-hidden bg-stone-700 h-[350px] md:h-[450px]">
        
        {/* Background Image with Overlay */}
        <Image 
          src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="Two blue chairs in a room"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-start justify-center px-10 md:px-20 z-10 w-full md:w-[60%]">
          <h2 className="text-4xl md:text-5xl font-medium text-white mb-10 leading-[1.2] tracking-tight">
            When We Create<br />Furniture, We Strive For<br />The Finest Quality.
          </h2>
          <button className="bg-white text-stone-900 px-7 py-3 rounded-full font-medium text-[15px] hover:bg-stone-100 transition-colors shadow-lg">
            See Products
          </button>
        </div>

        {/* Floating small button top right */}
        <div className="hidden md:block absolute top-8 right-8 z-10">
           <button className="bg-stone-900/40 backdrop-blur-md border border-white/20 text-white rounded-full pl-6 pr-2 py-2 flex items-center gap-4 hover:bg-stone-900/60 transition-colors">
              <span className="font-medium text-[13px]">Book an appointment</span>
              <div className="bg-white text-stone-900 p-2 rounded-full">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
              </div>
           </button>
        </div>

      </div>
    </section>
  );
}
