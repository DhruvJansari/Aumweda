"use client";

import { motion } from "framer-motion";

export default function WhatWeStandFor() {
  const values = [
    {
      title: "Authenticity",
      desc: "We partner only with verified and ethical suppliers who share our commitment to purity, transparency, and genuine organic products.",
      image:
        "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "Holistic Health",
      desc: "True wellness goes beyond physical health. Our products nurture the mind, body, and spirit through the timeless principles of Ayurveda.",
      image:
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "Sustainability",
      desc: "From eco-conscious sourcing to minimal waste packaging, we work to ensure our impact on the planet remains positive.",
      image:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "Community & Trust",
      desc: "Aumveda is more than a marketplace. We are building a community of wellness seekers guided by knowledge and shared values.",
      image:
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <section id="ourstands" className="w-full bg-white">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.4 }}
        className="text-center py-16 md:py-24 px-6 max-w-6xl mx-auto"
      >
        <p className="text-xs tracking-[0.35em] uppercase text-[#2f4f3f]/70 mb-4">
          Our Philosophy
        </p>

        <h2 className="text-2xl md:text-4xl font-semibold tracking-[0.1em] text-[#2f4f3f]">
          What We Stand For
        </h2>

        <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-6"></div>
      </motion.div>

      {/* Values */}
      {values.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.35 }}
          className={`relative py-16 md:py-20 px-6 ${
            index % 2 === 0 ? "bg-[#f6f8f6]" : "bg-white"
          }`}
        >
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Decorative number */}
            <span className="absolute left-4 md:left-10 top-6 md:top-10 text-[70px] md:text-[120px] font-semibold text-[#2f4f3f]/10 select-none">
              0{index + 1}
            </span>

            {/* Title */}
            <div className="relative z-10">
              <h3 className="text-xl md:text-3xl font-semibold text-[#2f4f3f] tracking-[0.08em]">
                {item.title}
              </h3>

              <div className="w-14 h-[2px] bg-[#2f4f3f]/40 mt-4"></div>
            </div>

            {/* Description */}
            <div className="relative z-10">
              <p className="text-sm md:text-base text-[#2f4f3f]/80 leading-relaxed max-w-xl">
                {item.desc}
              </p>
            </div>
          </div>

          {/* Decorative Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-10 md:mt-0 md:absolute md:bottom-6 md:right-10 flex justify-center md:block"
          >
            <img
              src={item.image}
              alt=""
              className="w-28 h-28 md:w-40 md:h-40 object-cover shadow-md border border-[#2f4f3f]/10"
            />
          </motion.div>
        </motion.div>
      ))}
    </section>
  );
}
