"use client";

import { motion } from "framer-motion";

export default function ProductCategories() {
  const categories = [
    {
      name: "Organic Food",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Natural Skincare",
      image:
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Herbal Supplements",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Ayurvedic Medicines",
      image:
        "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Organic Clothing",
      image:
        "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Eco-Friendly Living",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="categories" className="w-full py-16 px-4 sm:px-6 bg-[#eef3ef]">
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]">
          OUR PRODUCT CATEGORIES
        </h2>

        <div className="w-16 sm:w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-3 sm:mt-4"></div>

        <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-[#2f4f3f]/80 leading-relaxed px-2 sm:px-0">
          Discover our curated collection of organic, Ayurvedic, and
          eco-friendly wellness products designed to support a healthier
          lifestyle.
        </p>
      </motion.div>

      {/* Category Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
      >
        {categories.map((cat, index) => (
          <motion.div
            key={index}
            variants={item}
            whileHover={{ y: -6 }}
            className="relative group overflow-hidden cursor-pointer"
          >
            <motion.img
              src={cat.image}
              alt={cat.name}
              className="w-full h-[200px] sm:h-[240px] md:h-[260px] object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.5 }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#2f4f3f]/35 flex items-center justify-center transition group-hover:bg-[#2f4f3f]/45">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-white text-sm sm:text-md tracking-[0.1em] font-semibold text-center px-2"
              >
                {cat.name}
              </motion.h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
