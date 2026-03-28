import Image from 'next/image';
import { ArrowUpRight, Building2, MapPin, Sofa, Warehouse } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const regions = [
  {
    name: 'London',
    note: 'Flagship studio with curated living-room collections and design consultations.',
  },
  {
    name: 'United States',
    note: 'Multiple experience centers with premium sofa walls, recliners, and lounge seating.',
  },
  {
    name: 'Dubai',
    note: 'Modern showroom featuring warm neutrals, statement chairs, and luxury apartment styling.',
  },
  {
    name: 'Canada',
    note: 'Comfort-first stores built around family living and durable upholstery collections.',
  },
  {
    name: 'Russia',
    note: 'Gallery-inspired spaces with sculpted seating, layered textures, and bold room sets.',
  },
  {
    name: 'India',
    note: '35+ stores across India with our widest range of sofas, chairs, and handcrafted home pieces.',
  },
];

const numbers = [
  { label: 'Global destinations', value: '6+' },
  { label: 'India retail network', value: '35+' },
  { label: 'Years in furniture', value: '15+' },
];

export default function StoresPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />

      <section className="mx-auto w-full max-w-[1400px] px-6 pb-8 pt-8 md:px-8">
        <div className="rounded-[44px] bg-[#f4ecdf] px-8 py-10 shadow-[0_24px_80px_rgba(28,25,23,0.06)] md:px-12 md:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[760px]">
              <div className="inline-flex items-center rounded-full border border-stone-300/70 bg-white/80 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.24em] text-stone-600">
                Our Stores
              </div>

              <h1 className="mt-6 max-w-[12ch] text-[42px] font-medium leading-[0.98] tracking-[-0.05em] text-stone-900 sm:text-[56px] md:text-[70px]">
                Premium furniture spaces built for real visits.
              </h1>
            </div>

            <div className="max-w-[420px]">
              <p className="text-[16px] leading-8 text-stone-600">
                Discover our showrooms in London, the United States, Dubai, Canada, Russia, and across India. Each location is styled to feel calm, tactile, and deeply comfortable from the first step inside.
              </p>

              <a
                href="#locations"
                className="mt-6 inline-flex items-center justify-center gap-3 rounded-full bg-stone-900 px-7 py-4 text-[15px] font-medium text-white transition-colors hover:bg-black"
              >
                Browse Locations
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="relative min-h-[420px] overflow-hidden rounded-[38px] bg-[#ddd5ca]">
              <Image
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                alt="Premium furniture showroom"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-stone-900/5 to-transparent" />

              <div className="absolute bottom-5 left-5 rounded-[28px] bg-white/90 px-5 py-4 backdrop-blur-sm">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
                  Signature Experience
                </p>
                <p className="mt-2 max-w-[280px] text-[20px] font-medium leading-tight text-stone-900">
                  Spacious sofa displays, warm lighting, and textures you can actually feel.
                </p>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-[38px] bg-white p-7 shadow-[0_18px_50px_rgba(28,25,23,0.04)]">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
                  Store Reach
                </p>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-[24px] bg-stone-50 px-4 py-5">
                    <p className="text-[34px] font-medium tracking-[-0.04em] text-stone-900">6+</p>
                    <p className="mt-1 text-[14px] leading-6 text-stone-600">global markets</p>
                  </div>
                  <div className="rounded-[24px] bg-stone-900 px-4 py-5 text-white">
                    <p className="text-[34px] font-medium tracking-[-0.04em]">35+</p>
                    <p className="mt-1 text-[14px] leading-6 text-stone-300">stores in India</p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[190px] overflow-hidden rounded-[38px] bg-[#d9cfbf]">
                <Image
                  src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
                  alt="Cozy furniture retail corner"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 rounded-[24px] bg-white/88 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[14px] leading-6 text-stone-600">
                    Designed for premium walkthroughs, comfort testing, and in-store styling help.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-6 py-6 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {numbers.map((item) => (
            <article
              key={item.label}
              className="rounded-[34px] border border-stone-200/80 bg-white px-6 py-7 shadow-[0_18px_50px_rgba(28,25,23,0.04)]"
            >
              <p className="text-[40px] font-medium tracking-[-0.05em] text-stone-900">
                {item.value}
              </p>
              <p className="mt-2 text-[15px] leading-7 text-stone-600">
                {item.label}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="locations"
        className="mx-auto grid w-full max-w-[1400px] gap-6 px-6 py-14 md:px-8 lg:grid-cols-[0.92fr_1.08fr]"
      >
        <div className="rounded-[40px] bg-white p-7 shadow-[0_24px_70px_rgba(28,25,23,0.05)] md:p-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
            Global Presence
          </p>
          <h2 className="mt-4 text-[34px] font-medium leading-tight tracking-[-0.04em] text-stone-900 md:text-[46px]">
            Every store carries the same cozy premium language.
          </h2>
          <p className="mt-5 text-[15px] leading-8 text-stone-600">
            Our retail spaces are not just showrooms. They are styled homes where you can feel cushion depth, compare fabrics, and explore how sofas, chairs, and accent pieces work together in a complete room.
          </p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-[28px] bg-stone-50 px-5 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#efe7db] text-stone-900">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[18px] font-medium text-stone-900">India leads our network</p>
                  <p className="text-[14px] text-stone-600">35+ stores with our broadest product range and styling support.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-stone-50 px-5 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#efe7db] text-stone-900">
                  <Warehouse className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[18px] font-medium text-stone-900">Premium in-store assistance</p>
                  <p className="text-[14px] text-stone-600">Layout guidance, fabric help, and comfort matching for every room type.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-stone-50 px-5 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#efe7db] text-stone-900">
                  <Sofa className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[18px] font-medium text-stone-900">Built around sofa living</p>
                  <p className="text-[14px] text-stone-600">Large-format seating displays with matching lounge chairs and tables.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {regions.map((region) => (
            <article
              key={region.name}
              className="rounded-[34px] border border-stone-200/80 bg-white px-6 py-7 shadow-[0_18px_50px_rgba(28,25,23,0.04)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#efe7db] text-stone-900">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-[28px] font-medium tracking-[-0.04em] text-stone-900">
                {region.name}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-stone-600">
                {region.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-6 pb-20 md:px-8">
        <div className="rounded-[42px] bg-stone-900 px-8 py-10 text-white md:px-12 md:py-14">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-300">
            Retail Promise
          </p>
          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[700px]">
              <h2 className="text-[34px] font-medium leading-tight tracking-[-0.04em] text-white md:text-[48px]">
                Wherever you visit us, the feeling stays the same: calm, premium, tactile, and deeply comfortable.
              </h2>
              <p className="mt-4 text-[15px] leading-8 text-stone-300">
                Explore our stores to test materials, compare silhouettes, and find sofas and chairs that match your home with confidence.
              </p>
            </div>

            <a
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-[15px] font-medium text-stone-900 transition-colors hover:bg-stone-100"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
