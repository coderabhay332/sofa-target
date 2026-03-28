import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export default function Products() {
  const filters = ["All", "Chair", "Cabinet", "Sofa", "Bed"];
  
  const products = [
    {
      id: 1,
      name: "Easy Sofa",
      price: "$066.00",
      image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 2,
      name: "Easy Sofa",
      price: "$126.00",
      image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 3,
      name: "Cabinet",
      price: "$138.00",
      image: "https://images.unsplash.com/photo-1634712282287-14ed57b9cc89?w=900&auto=format&fit=crop&q=80"
    },
    {
      id: 4,
      name: "Rumpi Chair",
      price: "$100.00",
      image: "https://images.unsplash.com/photo-1684165610413-2401399e0e59?w=900&auto=format&fit=crop&q=80"
    },
    {
      id: 5,
      name: "Ramp Toll",
      price: "$86.00",
      image: "https://images.unsplash.com/photo-1503602642458-232111445657?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      id: 6,
      name: "Almirah",
      price: "$222.00",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <section className="w-full max-w-[1400px] mx-auto px-8 py-20 pb-32">
      <div className="flex flex-col items-center mb-16">
        <h2 className="text-4xl md:text-5xl font-medium text-stone-900 mb-8 tracking-tight">
          Our Best Quality Products
        </h2>
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3">
          {filters.map((filter, i) => (
            <button
              key={i}
              className={`px-6 py-2 rounded-full text-[15px] font-medium transition-colors ${
                i === 0 
                  ? 'bg-[#1c1a19] text-white border border-[#1c1a19]' 
                  : 'bg-transparent text-stone-600 border border-stone-200 hover:border-stone-400'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="relative bg-[#f6f5f3] rounded-[40px] pt-10 px-8 pb-10 min-h-[400px] flex flex-col group cursor-pointer transition-all duration-300 hover:shadow-lg border border-stone-100/50">
            {/* The product image */}
            <div className="relative w-full aspect-square flex-1 flex items-center justify-center mb-6">
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className="object-contain mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Text at bottom left */}
            <div className="absolute bottom-10 left-8 right-[100px] flex items-center justify-between z-10">
              <span className="text-[14px] text-stone-500 font-medium">{product.name}</span>
              <span className="text-[16px] text-stone-900 font-bold">{product.price}</span>
            </div>

            {/* Bottom Right Cutout for the button */}
            <div className="absolute bottom-0 right-0 bg-[#fafaf9] rounded-tl-[40px] pl-6 pt-6 pb-0 pr-0">
              {/* Inner corner shadows for cutout shape. #fafaf9 is the page background (stone-50) */}
              <div className="absolute bottom-0 -left-6 w-6 h-6 bg-transparent rounded-br-[24px] shadow-[10px_10px_0_10px_#fafaf9]"></div>
              <div className="absolute -top-6 right-0 w-6 h-6 bg-transparent rounded-br-[24px] shadow-[10px_10px_0_10px_#fafaf9]"></div>

              {/* The button */}
              <button className="bg-[#1c1a19] text-white p-4 flex items-center justify-center rounded-full hover:bg-black transition-transform duration-300 transform group-hover:scale-110 relative z-10 w-[60px] h-[60px] shadow-md">
                <ArrowUpRight className="w-6 h-6 stroke-[2]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
