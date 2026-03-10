export default function FoundingValues() {
  const values = [
    {
      number: "01",
      title: "Purity First",
      desc: "No harmful chemicals. No shortcuts. Every product reflects our commitment to natural integrity.",
    },
    {
      number: "02",
      title: "Wisdom of Tradition",
      desc: "Centuries of Ayurvedic knowledge guide our approach to health and holistic wellness.",
    },
    {
      number: "03",
      title: "Modern Convenience",
      desc: "Ancient wellness delivered through a seamless and accessible modern platform.",
    },
    {
      number: "04",
      title: "Sustainable Impact",
      desc: "Caring for your health while protecting the planet for future generations.",
    },
  ];

  return (
    <section className="w-full py-28 px-6 bg-[#f6f8f6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.35em] uppercase text-[#2f4f3f]/70 mb-4">
            Our Core Principles
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] text-[#2f4f3f]">
            Our Founding Values
          </h2>

          <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-6"></div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {values.map((item, index) => (
            <div
              key={index}
              className="relative bg-white border border-[#2f4f3f]/10 p-10 text-center hover:shadow-lg transition"
            >
              {/* Large Background Number */}
              <span className="absolute top-4 left-4 text-[80px] font-semibold text-[#2f4f3f]/5 select-none">
                {item.number}
              </span>

              {/* Visible Number */}
              <div className="text-3xl font-semibold text-[#2f4f3f]/40 mb-6">
                {item.number}
              </div>

              {/* Title */}
              <h3 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-4">
                {item.title}
              </h3>

              {/* Divider */}
              <div className="w-10 h-[1px] bg-[#2f4f3f]/30 mx-auto mb-5"></div>

              {/* Description */}
              <p className="text-xs text-[#2f4f3f]/70 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Background Word */}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[140px] font-semibold text-[#2f4f3f]/5 tracking-widest select-none">
        VALUES
      </span>
    </section>
  );
}
