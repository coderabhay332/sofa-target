import Image from 'next/image';
import { ArrowUpRight, LampFloor, Sofa, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const highlights = [
  {
    title: '15+ years of craft',
    description: 'We have been shaping cozy living rooms with sofas, lounge chairs, and statement seating for more than a decade.',
    icon: Sparkles,
  },
  {
    title: 'Built around comfort',
    description: 'Every curve, cushion, and timber detail is selected to make spaces feel soft, calm, and lived in.',
    icon: Sofa,
  },
  {
    title: 'Made for real homes',
    description: 'From compact city apartments to large family rooms, our pieces are designed to age beautifully.',
    icon: LampFloor,
  },
];

const milestones = [
  'Started as a small family furniture studio with a focus on handcrafted sofas.',
  'Expanded into accent chairs, coffee tables, and warm home styling essentials.',
  'Now curate complete cozy collections with modern silhouettes and timeless materials.',
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />

      <section className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-6 pb-8 pt-8 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[42px] bg-[#f3ede4] px-8 py-10 shadow-[0_24px_80px_rgba(28,25,23,0.06)] md:px-12 md:py-14">
            <div className="inline-flex items-center rounded-full border border-stone-300/70 bg-white/80 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.24em] text-stone-600">
              About Modulive
            </div>

            <h1 className="mt-7 max-w-[10ch] text-[42px] font-medium leading-[0.98] tracking-[-0.05em] text-stone-900 sm:text-[56px] md:text-[72px]">
              Cozy furniture made with a lasting point of view.
            </h1>

            <p className="mt-6 max-w-[560px] text-[16px] leading-8 text-stone-600 md:text-[17px]">
              For 15+ years, we have designed sofas, chairs, and soft living essentials that bring warmth into everyday spaces. Our work blends premium materials, calm proportions, and a lived-in elegance that feels at home from day one.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#story"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-stone-900 px-7 py-4 text-[15px] font-medium text-white transition-colors hover:bg-black"
              >
                Discover Our Story
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <div className="inline-flex items-center rounded-full border border-stone-300/80 bg-stone-50 px-6 py-4 text-[15px] text-stone-600">
                Premium comfort, handcrafted character, timeless silhouettes
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[42px] bg-[#ddd5ca] shadow-[0_24px_80px_rgba(28,25,23,0.06)]">
            <Image
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
              alt="Warm premium living room with sofa"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-stone-900/10 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 rounded-[30px] bg-white/88 p-5 backdrop-blur-sm">
              <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-stone-500">
                Signature Mood
              </p>
              <p className="mt-2 text-[22px] font-medium leading-tight text-stone-900">
                Soft neutrals, generous seating, and crafted details that make every room feel settled.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="rounded-[34px] border border-stone-200/80 bg-white px-6 py-7 shadow-[0_18px_50px_rgba(28,25,23,0.04)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#efe7db] text-stone-900">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-[24px] font-medium tracking-[-0.03em] text-stone-900">
                  {item.title}
                </h2>
                <p className="mt-3 text-[15px] leading-7 text-stone-600">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="story"
        className="mx-auto grid w-full max-w-[1400px] gap-6 px-6 py-14 md:px-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div className="rounded-[40px] bg-white p-7 shadow-[0_24px_70px_rgba(28,25,23,0.05)] md:p-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
            Our Story
          </p>
          <h2 className="mt-4 text-[34px] font-medium leading-tight tracking-[-0.04em] text-stone-900 md:text-[46px]">
            We started with sofas, then built a home around them.
          </h2>
          <p className="mt-5 text-[15px] leading-8 text-stone-600">
            Modulive began with a simple belief: the furniture you use every day should feel refined, dependable, and deeply comfortable. What started with sofa-making slowly grew into a complete collection of chairs, tables, and living-room pieces designed to create a softer rhythm at home.
          </p>

          <div className="mt-8 space-y-4">
            {milestones.map((milestone) => (
              <div
                key={milestone}
                className="rounded-[24px] bg-stone-50 px-5 py-4 text-[15px] leading-7 text-stone-600"
              >
                {milestone}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="relative min-h-[260px] overflow-hidden rounded-[34px] bg-[#ddd4c7] sm:min-h-[340px]">
            <Image
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80"
              alt="Crafted beige armchair"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-[34px] bg-[#f1e8dc] p-7">
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
                Materials
              </p>
              <p className="mt-4 text-[26px] font-medium leading-tight tracking-[-0.04em] text-stone-900">
                Oak, boucle, linen, leather, and warm finishes chosen for texture first.
              </p>
            </div>
            <div className="relative min-h-[220px] overflow-hidden rounded-[34px] bg-[#d8cec1]">
              <Image
                src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80"
                alt="Cozy neutral living room"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-6 pb-20 md:px-8">
        <div className="rounded-[42px] bg-stone-900 px-8 py-10 text-white md:px-12 md:py-14">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-300">
            Our Promise
          </p>
          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[700px]">
              <h2 className="text-[34px] font-medium leading-tight tracking-[-0.04em] text-white md:text-[48px]">
                We create pieces that feel premium on day one and even better after years of living with them.
              </h2>
              <p className="mt-4 text-[15px] leading-8 text-stone-300">
                From deep-seat sofas to accent chairs and layered room details, every product is shaped to bring comfort, calm, and a polished warmth into your home.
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
