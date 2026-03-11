"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MissionVision() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // image zoom on scroll
  const imageScale = useTransform(scrollYProgress, [0, 1.25], [1, 1.25]);

  // cards move same direction as scroll
  const cardsY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="goals" ref={ref} className="w-full relative overflow-hidden">
      {/* Background image with scroll zoom */}
      <motion.div
        style={{
          scale: imageScale,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1600&auto=format&fit=crop')",
        }}
        className="absolute inset-0 bg-cover bg-center"
      />

      {/* dark overlay */}
      <div className="absolute inset-0 bg-[#1e1a17]/70"></div>

      <div className="relative max-w-6xl mx-auto py-28 px-6 text-white">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.35em] uppercase text-white/70 mb-4">
            Our Purpose
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.08em]">
            Mission & Vision
          </h2>

          <div className="w-20 h-[1px] bg-white/40 mx-auto mt-6"></div>
        </motion.div>

        {/* Cards */}
        <motion.div
          style={{ y: cardsY }}
          className="grid md:grid-cols-2 gap-10"
        >
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ y: -8 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 p-10"
          >
            <span className="text-xs tracking-[0.35em] uppercase text-white/70">
              Our Mission
            </span>

            <h3 className="text-xl font-semibold mt-4 mb-4">
              Making Ayurveda Accessible
            </h3>

            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              To make authentic Ayurveda, herbal health, and organic living
              accessible to every household in India through a trusted platform
              that prioritises quality, sustainability, and holistic wellness.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.5 }}
            whileHover={{ y: -8 }}
            className="bg-white/10 backdrop-blur-sm border border-white/20 p-10"
          >
            <span className="text-xs tracking-[0.35em] uppercase text-white/70">
              Our Vision
            </span>

            <h3 className="text-xl font-semibold mt-4 mb-4">
              India’s Trusted Wellness Marketplace
            </h3>

            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              To become India’s most trusted wellness marketplace where
              traditional medicine and organic living inspire healthier,
              happier, and more sustainable lifestyles for generations.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
