"use client";

import { FaLeaf } from "react-icons/fa";
import { GiMeditation } from "react-icons/gi";
import { FaGlobeAsia } from "react-icons/fa";
import { FaBoxOpen } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhyChoose() {
  const features = [
    {
      title: "100% Natural & Certified Organic",
      desc: "Every product meets strict standards for purity, sustainability, and effectiveness.",
      icon: FaLeaf,
    },
    {
      title: "Powered by Ayurveda",
      desc: "Time-honoured Ayurvedic knowledge combined with modern wellness practices.",
      icon: GiMeditation,
    },
    {
      title: "Eco-Conscious Living",
      desc: "From organic clothing to eco-friendly essentials, we support sustainable lifestyles.",
      icon: FaGlobeAsia,
    },
    {
      title: "Delivery Across India",
      desc: "Your wellness journey is just a click away with reliable nationwide delivery.",
      icon: FaBoxOpen,
    },
  ];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="whychoose" className="w-full py-15 px-6 bg-[#f6f8f6]">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.5 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <h2 className="text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]">
          WHY CHOOSE AUMVEDA
        </h2>

        <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-4"></div>

        <p className="mt-4 text-sm text-[#2f4f3f]/80 leading-relaxed">
          Every product we offer is thoughtfully selected to support your
          journey toward health, balance, and sustainable living.
        </p>
      </motion.div>

      {/* Feature Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {features.map((itemData, index) => {
          const Icon = itemData.icon;

          return (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -8 }}
              className="text-center p-7 border border-[#2f4f3f]/15 hover:border-[#2f4f3f]/40 transition duration-300 bg-white"
            >
              <div className="flex justify-center mb-4">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <Icon className="text-3xl text-[#2f4f3f]" />
                </motion.div>
              </div>

              <h3 className="text-sm font-semibold tracking-wide mb-3 text-[#2f4f3f]">
                {itemData.title}
              </h3>

              <p className="text-xs text-[#2f4f3f]/70 leading-relaxed">
                {itemData.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
