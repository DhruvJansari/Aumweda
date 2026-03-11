"use client";

import { motion } from "framer-motion";
import TransitionLink from "./TransitionLink";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="w-full py-24 px-6 bg-[#eef3ef] text-center overflow-hidden"
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.5 }}
        className="text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]"
      >
        START YOUR WELLNESS JOURNEY
      </motion.h2>
      {/* Decorative Line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true, amount: 0.5 }}
        className="h-[1px] bg-[#2f4f3f]/30 mx-auto my-6"
      ></motion.div>
      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        viewport={{ once: true, amount: 0.5 }}
        className="max-w-xl mx-auto text-sm text-[#2f4f3f]/80 mb-8"
      >
        Discover organic products, Ayurvedic remedies, herbal supplements, and
        eco-friendly essentials crafted to support your health and balanced
        lifestyle.
      </motion.p>
      <TransitionLink href="/about#contact">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{
            scale: 1.05,
            y: -3,
          }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true, amount: 0.5 }}
          className="px-10 py-3 border border-[#2f4f3f] text-[#2f4f3f] tracking-[0.1em] uppercase text-sm hover:bg-[#2f4f3f] hover:text-white transition shadow-sm hover:shadow-md"
        >
          Shop Now
        </motion.button>
      </TransitionLink>
    </section>
  );
}
