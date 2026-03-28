import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import PromoBanner from "./components/PromoBanner";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-stone-50 overflow-hidden font-sans">
      <Navbar />
      <Hero />
      <Stats />
      <Products />
      <WhyChooseUs />
      <PromoBanner />
      <Newsletter />
      <Footer />
    </main>
  );
}
