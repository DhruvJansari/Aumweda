"use client";

import { FaLeaf } from "react-icons/fa";
import { GiMeditation } from "react-icons/gi";
import { FaSeedling } from "react-icons/fa";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function OurStory() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const storySteps = [
    {
      icon: FaSeedling,
      title: "A Vision Rooted in Nature",
      text: "Aumveda Wellness LLP was founded on a simple yet powerful belief — that nature holds the answers to our most fundamental health needs.",
      slogan: "Root Yourself in Nature",
    },
    {
      icon: FaLeaf,
      title: "Bridging Tradition & Modern Life",
      text: "In a world increasingly driven by synthetic solutions, we envisioned a platform where traditional Ayurvedic wisdom meets modern accessibility.",
      slogan: "Ancient Wisdom, Modern Wellness",
    },
    {
      icon: GiMeditation,
      title: "Holistic Wellness for Everyone",
      text: "Our mission is to create a space where individuals can discover genuine Ayurvedic remedies, organic products, and sustainable lifestyle essentials.",
      slogan: "Balance Mind, Body & Nature",
    },
  ];

  return (
    <section id="ourstory" ref={ref} className="w-full py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.35em] uppercase text-[#2f4f3f]/70 mb-4">
            Our Story
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.08em] text-[#2f4f3f]">
            Where Nature Meets Modern Wellness
          </h2>

          <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-6"></div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-1/2 top-0 h-full w-[1px] bg-[#2f4f3f]/20 hidden md:block"></div>

          <div className="space-y-16">
            {storySteps.map((step, index) => {
              const Icon = step.icon;
              const fromLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: fromLeft ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  viewport={{ once: true, amount: 0.5 }}
                  className="grid md:grid-cols-2 gap-12 items-center"
                >
                  {/* Text */}
                  <div className={`${!fromLeft ? "md:order-2" : ""}`}>
                    <div className="flex items-center gap-4 mb-4">
                      {/* Icon */}
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 120 }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="w-10 h-10 flex items-center justify-center border border-[#2f4f3f]/20"
                      >
                        <Icon className="text-[#2f4f3f]" />
                      </motion.div>

                      <span className="text-xs tracking-[0.3em] text-[#2f4f3f]/60">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#2f4f3f] mb-3">
                      {step.title}
                    </h3>

                    <p className="text-sm text-[#2f4f3f]/80 leading-relaxed">
                      {step.text}
                    </p>
                  </div>

                  {/* Slogan Block */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true, amount: 0.5 }}
                    className="hidden md:flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full h-[120px] bg-[#f6f8f6] border border-[#2f4f3f]/10 flex items-center justify-center px-6"
                    >
                      <p className="text-sm tracking-[0.25em] uppercase text-[#2f4f3f]/70 text-center">
                        {step.slogan}
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Brand Meaning */}
        <div className="mt-24 bg-[#f6f8f6] py-14 px-10 text-center relative overflow-hidden">
          {/* Parallax AUM */}
          <motion.span
            style={{ y: bgY }}
            className="absolute inset-0 flex items-center justify-center text-[90px] md:text-[130px] font-semibold text-[#2f4f3f]/5 tracking-widest select-none"
          >
            AUM
          </motion.span>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, amount: 0.5 }}
            className="relative text-sm md:text-base text-[#2f4f3f]/80 max-w-3xl mx-auto leading-relaxed"
          >
            The name <strong>Aumveda</strong> draws from the sacred sound
            <strong> “Aum” </strong> — symbolising universal harmony — and
            <strong> “Veda”</strong>, the ancient Sanskrit word for knowledge.
            Together they represent our commitment to timeless wellness wisdom
            delivered through a thoughtful and modern experience.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
