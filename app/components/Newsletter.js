import { Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[480px] w-full max-w-[1600px] items-center justify-center bg-white px-6 py-20 md:px-10">
      <div className="flex w-full max-w-[860px] flex-col items-center text-center">
        <h1 className="max-w-[820px] text-[34px] font-normal leading-[1.2] tracking-[-0.04em] text-neutral-900 sm:text-[46px] md:text-[62px]">
          Subscribe to our newsletter and
          <br />
          grab <span className="font-semibold">30% OFF</span>
        </h1>

        <form className="mt-10 flex w-full max-w-[780px] flex-col items-center justify-center gap-4 sm:flex-row sm:gap-3">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center text-[#8ea2ba]">
              <Mail className="h-9 w-9 rotate-[-14deg] stroke-[1.7]" />
            </div>

            <input
              type="email"
              placeholder="Your Email."
              className="h-[58px] w-[min(100vw-10rem,500px)] rounded-full border border-neutral-300 bg-white px-8 text-base text-neutral-800 outline-none placeholder:text-neutral-400 focus:border-neutral-500"
            />
          </div>

          <button
            type="submit"
            className="h-[58px] min-w-[166px] rounded-full bg-neutral-800 px-8 text-base font-medium text-white transition-colors hover:bg-black"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
