"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Plus, X } from 'lucide-react';

export default function WhyChooseUs() {
  const [openIndex, setOpenIndex] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const reasons = [
    { 
      title: "Sustainability", 
      desc: "Our commitment to the environment ensures all materials are ethically sourced and eco-friendly."
    },
    { 
      title: "Unrivaled quality", 
      desc: "Lorem ipsum dolor sit amet consectetur. Tincidunt est urna diam blandit fermentum nunc dolor."
    },
    { 
      title: "Unmatched variety", 
      desc: "We offer an extensive collection of styles to perfectly match your unique aesthetic and space requirements."
    },
    { 
      title: "Legacy of excellence", 
      desc: "With decades of experience, our supreme craftsmanship stands the test of time and evolving trends."
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-[1400px] mx-auto px-8 py-20 flex flex-col md:flex-row gap-16 md:gap-24 items-start">
      
      {/* Left side: Video/Image */}
      <div className="w-full md:w-1/2">
        <div className="flex flex-col gap-5">
          <div 
            className="relative w-full aspect-[4/3] rounded-[40px] overflow-hidden bg-stone-200 group cursor-pointer shadow-sm"
            onClick={() => !isPlaying && setIsPlaying(true)}
          >
             {!isPlaying ? (
               <>
                 <Image 
                   src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                   alt="Living Room"
                   fill
                   className="object-cover group-hover:scale-105 transition-transform duration-700"
                 />
                 {/* Play button overlay */}
                 <div className="absolute bottom-6 right-6 w-14 h-14 bg-[#1c1a19] text-white rounded-full flex items-center justify-center hover:bg-black transition-colors z-10 shadow-lg group-hover:scale-110 duration-300">
                    <Play className="w-5 h-5 fill-current ml-1" />
                 </div>
               </>
             ) : (
               <video 
                 className="w-full h-full object-cover" 
                 src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" 
                 autoPlay 
                 controls
               />
             )}
          </div>
          <p className="text-stone-700 font-semibold text-[15px] leading-snug">
            Watch the video and learn more about Modulive
          </p>
        </div>
      </div>

      {/* Right side: Accordion */}
      <div className="w-full md:w-1/2 flex flex-col pt-8 md:pt-0">
         <h2 className="text-4xl md:text-[44px] font-medium text-stone-900 mb-6 tracking-tight">Why Choose Us</h2>
         <p className="text-stone-400 text-sm mb-12 w-[90%] leading-relaxed">
           Here are the reasons why Modulive stands out as the ultimate choice in lighting solutions
         </p>

         <div className="flex flex-col gap-0 border-t border-stone-200/60">
            {reasons.map((reason, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={i} className="border-b border-stone-200/60 py-6">
                   <div 
                     className="flex items-center justify-between cursor-pointer group"
                     onClick={() => toggleAccordion(i)}
                   >
                      <h3 className={`text-[20px] font-medium transition-colors ${isOpen ? 'text-stone-900' : 'text-stone-500 group-hover:text-stone-600'}`}>
                        {reason.title}
                      </h3>
                      <button className="text-stone-400">
                        {isOpen ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                      </button>
                   </div>
                   {isOpen && reason.desc && (
                     <div className="pt-5 pr-12 animate-in fade-in slide-in-from-top-2 duration-300">
                       <p className="text-stone-500 text-[15px] leading-[1.6]">
                         {reason.desc}
                       </p>
                     </div>
                   )}
                </div>
              );
            })}
         </div>
      </div>

    </section>
  );
}
