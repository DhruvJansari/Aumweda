"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutHero() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // parallax transforms
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section
      id="about"
      ref={ref}
      className="w-full py-15 px-6 bg-[#f6f8f6] overflow-hidden border-t border-gray-300"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Decorative background text */}
        <motion.span
          style={{ y: bgY }}
          className="absolute top-0 left-0 text-[90px] md:text-[120px] font-semibold text-[#2f4f3f]/5 tracking-widest select-none"
        >
          AUMVEDA
        </motion.span>

        <div className="grid md:grid-cols-2 gap-16 items-center relative">
          {/* Left content */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.5 }}
            className="z-10"
          >
            <p className="text-xs tracking-[0.35em] uppercase text-[#2f4f3f]/70 mb-6">
              About Us
            </p>

            <h1 className="text-4xl md:text-6xl font-light text-[#2f4f3f] leading-tight tracking-[0.1em]">
              Rooted in Ancient
              <br />
              Ayurvedic Wisdom
            </h1>

            <div className="w-16 h-[1px] bg-[#2f4f3f]/40 my-8"></div>

            <p className="text-sm md:text-base text-[#2f4f3f]/80 leading-relaxed max-w-lg">
              Aumveda Wellness was created to reconnect modern lifestyles with
              the healing power of nature. By combining Ayurvedic tradition,
              organic living, and sustainable practices, we bring holistic
              wellness into everyday life.
            </p>
          </motion.div>

          {/* Right visual */}
          <motion.div style={{ y: imageY }} className="relative">
            <img
              src="https://i.pinimg.com/736x/84/87/6d/84876d63f399e69116a5c45067aabfa5.jpg"
              alt="Ayurvedic herbal oils"
              className="w-full h-[420px] object-cover rounded-sm"
            />

            {/* decorative element */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 w-32 h-32 border border-[#2f4f3f]/20"
            ></motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
