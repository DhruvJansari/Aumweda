"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

export default function FoundingValues() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const wordY = useTransform(scrollYProgress, [0, 1], [120, -120]);

  const values = [
    {
      number: "01",
      title: "Purity First",
      desc: "No harmful chemicals. No shortcuts.",
      detail:
        "Every product reflects our commitment to natural integrity and authentic wellness.",
    },
    {
      number: "02",
      title: "Wisdom of Tradition",
      desc: "Centuries of Ayurvedic knowledge.",
      detail:
        "Ancient healing practices guide our philosophy for modern holistic wellness.",
    },
    {
      number: "03",
      title: "Modern Convenience",
      desc: "Ancient wellness made accessible.",
      detail:
        "A seamless platform connecting traditional wisdom with modern lifestyles.",
    },
    {
      number: "04",
      title: "Sustainable Impact",
      desc: "Caring for people and planet.",
      detail:
        "We believe true wellness includes responsibility toward the Earth.",
    },
  ];

  return (
    <section
      id="values"
      ref={ref}
      className="w-full py-28 px-6 bg-[#f6f8f6] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.35em] uppercase text-[#2f4f3f]/70 mb-4">
            Our Core Principles
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] text-[#2f4f3f]">
            Our Founding Values
          </h2>

          <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-6"></div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 perspective-[1200px]">
          {values.map((item, index) => (
            <FlipCard key={index} item={item} />
          ))}
        </div>
      </div>

      {/* Background Word */}
      <motion.span
        style={{ y: wordY }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[140px] font-semibold text-[#2f4f3f]/5 tracking-widest select-none pointer-events-none"
      >
        VALUES
      </motion.span>
    </section>
  );
}

/* =========================
   Flip Card Component
========================= */

function FlipCard({ item }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true, amount: 0.5 }}
      className="h-[260px] relative"
      style={{ perspective: 1200 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{ rotateY: hovered ? 180 : 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="relative w-full h-full"
        style={{
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 bg-white border border-[#2f4f3f]/10 p-10 text-center shadow-sm"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <span className="absolute top-4 left-4 text-[80px] font-semibold text-[#2f4f3f]/5 select-none">
            {item.number}
          </span>

          <div className="text-3xl font-semibold text-[#2f4f3f]/40 mb-6">
            {item.number}
          </div>

          <h3 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-4">
            {item.title}
          </h3>

          <div className="w-10 h-[1px] bg-[#2f4f3f]/30 mx-auto mb-5"></div>

          <p className="text-xs text-[#2f4f3f]/70">{item.desc}</p>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 bg-[#2f4f3f] text-white flex items-center justify-center p-10 text-center"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <p className="text-sm leading-relaxed">{item.detail}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
