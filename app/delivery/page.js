import Image from 'next/image';
import { CheckCircle2, Home, PackageCheck, ShieldCheck, Sofa, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const services = [
  {
    title: 'Complete home setup',
    description: 'We do the heavy work from our end, from careful delivery coordination to placing and setting up your furniture properly inside your home.',
    icon: Home,
  },
  {
    title: 'Customization support',
    description: 'If you want to order a custom sofa, chair, or full sofa set, we help manage the details so the final piece reaches your home as intended.',
    icon: Sofa,
  },
  {
    title: 'Personal delivery responsibility',
    description: 'Your order is handled with direct attention. We treat the final handoff as a personal responsibility, not just a shipment.',
    icon: PackageCheck,
  },
];

const promises = [
  'Doorstep delivery with in-home placement and setup support.',
  'Customization guidance for fabric, size, finish, and seating comfort.',
  '100% refundable if you are not satisfied with the product experience.',
];

export default function DeliveryPage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />

      <section className="mx-auto w-full max-w-[1400px] px-6 pb-8 pt-8 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="flex flex-col justify-between rounded-[42px] bg-[#f3ebdf] px-8 py-10 shadow-[0_24px_80px_rgba(28,25,23,0.06)] md:px-12 md:py-12">
            <div>
              <div className="inline-flex items-center rounded-full border border-stone-300/70 bg-white/85 px-4 py-2 text-[12px] font-medium uppercase tracking-[0.24em] text-stone-600">
                Delivery Service
              </div>

              <h1 className="mt-6 max-w-[10ch] text-[42px] font-medium leading-[0.98] tracking-[-0.05em] text-stone-900 sm:text-[56px] md:text-[72px]">
                We bring the full furniture experience home.
              </h1>

              <p className="mt-6 max-w-[520px] text-[16px] leading-8 text-stone-600 md:text-[17px]">
                From delivery and in-home setup to customization support, we handle everything from our end with care. If you order a sofa, chair, or a full sofa set, getting it safely to your home is a responsibility we take personally.
              </p>
            </div>

            <div className="mt-10 rounded-[30px] bg-stone-900 px-6 py-6 text-white">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/12">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-300">
                    Satisfaction Promise
                  </p>
                  <p className="mt-2 text-[24px] font-medium leading-tight">
                    100% refundable if you are not satisfied with our product.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="relative min-h-[360px] overflow-hidden rounded-[42px] bg-[#ddd4c8] shadow-[0_24px_80px_rgba(28,25,23,0.06)]">
              <Image
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                alt="Furniture delivery and home setup"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/35 via-stone-900/5 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-[28px] bg-white/90 p-5 backdrop-blur-sm">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
                  White-Glove Feel
                </p>
                <p className="mt-2 text-[21px] font-medium leading-tight text-stone-900">
                  Delivery, placement, and setup arranged to feel smooth, premium, and stress-free.
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[34px] bg-white p-7 shadow-[0_18px_50px_rgba(28,25,23,0.04)]">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
                  Custom Orders
                </p>
                <p className="mt-4 text-[28px] font-medium leading-tight tracking-[-0.04em] text-stone-900">
                  Your sofa, your finish, your comfort.
                </p>
                <p className="mt-3 text-[15px] leading-7 text-stone-600">
                  We support fabric choices, dimensions, and personalization details before your order moves to delivery.
                </p>
              </div>

              <div className="rounded-[34px] bg-[#eee4d6] p-7">
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
                  Delivery Care
                </p>
                <p className="mt-4 text-[28px] font-medium leading-tight tracking-[-0.04em] text-stone-900">
                  We do the work from our end.
                </p>
                <p className="mt-3 text-[15px] leading-7 text-stone-600">
                  You do not have to worry about the setup process. Our goal is to make the final arrival feel simple and complete.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1400px] px-6 py-6 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((item) => {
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

      <section className="mx-auto grid w-full max-w-[1400px] gap-6 px-6 py-14 md:px-8 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="rounded-[40px] bg-white p-7 shadow-[0_24px_70px_rgba(28,25,23,0.05)] md:p-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-500">
            Our Promise
          </p>
          <h2 className="mt-4 text-[34px] font-medium leading-tight tracking-[-0.04em] text-stone-900 md:text-[46px]">
            If you trust us with your order, we stay responsible until it reaches your home the right way.
          </h2>
          <p className="mt-5 text-[15px] leading-8 text-stone-600">
            We believe premium furniture should come with premium follow-through. That means helping with custom requests, arranging careful delivery, and making sure the experience feels complete from checkout to home setup.
          </p>

          <div className="mt-8 grid gap-4">
            {promises.map((promise) => (
              <div
                key={promise}
                className="flex items-start gap-4 rounded-[26px] bg-stone-50 px-5 py-5"
              >
                <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-900 shadow-sm">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <p className="text-[15px] leading-7 text-stone-600">{promise}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="relative min-h-[260px] overflow-hidden rounded-[38px] bg-[#ded2c4]">
            <Image
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80"
              alt="Premium chair delivered to a styled room"
              fill
              className="object-cover"
            />
          </div>

          <div className="rounded-[38px] bg-stone-900 px-8 py-8 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-stone-300">
                Personal Commitment
              </p>
            </div>
            <p className="mt-5 text-[30px] font-medium leading-tight tracking-[-0.04em]">
              Every custom sofa, chair, or sofa set is handled with the expectation that it should arrive exactly where it belongs: in your home.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
