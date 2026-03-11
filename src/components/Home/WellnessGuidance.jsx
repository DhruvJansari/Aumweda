"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TransitionLink from "../TransitionLink";

export default function WellnessGuidance() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax movement
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  const services = [
    {
      title: "Product Consultation",
      desc: "Our trained wellness advisors help you choose the right Ayurvedic medicines, herbal supplements, and organic wellness products tailored to your unique health profile and lifestyle.",
    },
    {
      title: "Wellness Guidance",
      desc: "We guide you in building sustainable habits rooted in Ayurveda — including natural skincare routines, organic nutrition, seasonal wellness practices, and holistic lifestyle tips.",
    },
    {
      title: "Pan-India Delivery",
      desc: "From major metropolitan cities to smaller towns, Aumveda Wellness delivers authentic organic and Ayurvedic products safely and reliably across India.",
    },
  ];

  return (
    <section
      id="wellness-guidance"
      ref={ref}
      className="w-full py-20 px-6 bg-[#f6f8f6] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Parallax Image */}
        <motion.div style={{ y }} className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1600&auto=format&fit=crop"
            alt="Wellness Guidance"
            className="w-full h-[420px] object-cover scale-105"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold tracking-[0.1em] text-[#2f4f3f]">
            WELLNESS, DELIVERED TO YOU
          </h2>

          <div className="w-16 h-[1px] bg-[#2f4f3f]/30 my-6"></div>

          <p className="text-sm text-[#2f4f3f]/80 leading-relaxed mb-6">
            Need guidance on the right product? Our expert wellness consultants
            are here to help you make informed choices — because your health
            deserves personalised attention.
          </p>

          <p className="text-sm text-[#2f4f3f]/70 leading-relaxed mb-8">
            At Aumveda Wellness, we go beyond product delivery. We support your
            complete wellness journey — from discovering the right Ayurvedic
            remedies and herbal supplements to integrating organic living into
            your everyday routine.
          </p>

          {/* Services */}
          <div className="space-y-4 mb-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.5 }}
                className="flex gap-4"
              >
                <div className="w-2 h-2 bg-[#2f4f3f] mt-2"></div>

                <div>
                  <h4 className="text-sm font-semibold text-[#2f4f3f]">
                    {service.title}
                  </h4>

                  <p className="text-xs text-[#2f4f3f]/70 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <TransitionLink href="/about#contact" className="inline-block">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true, amount: 0.5 }}
              className="px-8 py-3 border border-[#2f4f3f] text-sm tracking-[0.1em] uppercase text-[#2f4f3f] hover:bg-[#2f4f3f] hover:text-white transition"
            >
              Get Wellness Advice
            </motion.span>
          </TransitionLink>

          <p className="text-xs text-[#2f4f3f]/60 mt-6 leading-relaxed">
            At Aumveda Wellness, your health is our highest priority. We are
            committed to delivering products and services that are safe,
            genuine, and aligned with the principles of holistic wellness.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
