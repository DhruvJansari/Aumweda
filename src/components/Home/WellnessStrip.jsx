"use client";

export default function WellnessStrip() {
  const items = [
    "100% Natural Ingredients",
    "Certified Organic Products",
    "Inspired by Ayurveda",
    "Eco-Friendly Living",
    "Pan-India Delivery",
    "Sustainable Packaging",
    "Holistic Wellness",
  ];

  return (
    <section className="w-full bg-[#eef3ef] border-y border-[#2f4f3f]/15 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee py-4">
        {[...items, ...items].map((text, index) => (
          <span
            key={index}
            className="mx-10 text-xs md:text-sm tracking-[0.25em] text-[#2f4f3f] uppercase"
          >
            {text}
            {/* <span className="mx-10 text-[#2f4f3f]/30">•</span> */}
          </span>
        ))}
      </div>
    </section>
  );
}
