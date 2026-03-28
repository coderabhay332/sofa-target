export default function Stats() {
  const stats = [
    {
      value: "18K+",
      desc: "Happy and loyal customers buy our products",
    },
    {
      value: "700+",
      desc: "Products that we have created and sold on the market",
    },
    {
      value: "95%",
      desc: "Customers who have purchased and next come back",
    },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto px-8 py-20 mt-16 flex flex-col md:flex-row items-center justify-between gap-12 border-t border-stone-200">
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col items-center text-center max-w-[200px]">
          <h2 className="text-5xl md:text-6xl font-sans font-medium text-stone-900 mb-4">{stat.value}</h2>
          <p className="text-stone-400 text-sm leading-relaxed">{stat.desc}</p>
        </div>
      ))}
    </section>
  );
}
