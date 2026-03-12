"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import Image from "next/image";

import "swiper/css";
import TransitionLink from "../TransitionLink";

export default function Hero() {
  const slides = [
    {
      title: "Root Yourself in Nature",
      subtitle: "Rise in Wellness",
      image:
        "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=2070&auto=format&fit=crop",
      alt: "Organic Ayurvedic herbs and natural wellness ingredients",
    },
    {
      title: "Ayurveda for Modern Life",
      subtitle: "Ancient wisdom for everyday wellness",
      image:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop",
      alt: "Ayurvedic herbal powders and natural medicine",
    },
    {
      title: "Organic Living Starts Here",
      subtitle: "Pure ingredients. Sustainable choices.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
      alt: "Organic wellness products and Ayurvedic ingredients",
    },
  ];

  return (
    <section id="home" className="w-full">
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-[55vh] md:h-[65vh]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full overflow-hidden">
              {/* Background Image */}
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 7, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  className="object-cover"
                />
              </motion.div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/25"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white max-w-2xl px-6">
                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-xs md:text-sm tracking-[0.35em] uppercase mb-4"
                  >
                    {slide.subtitle}
                  </motion.p>

                  {/* Only first slide uses H1 */}
                  {index === 0 ? (
                    <motion.h1
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="text-3xl md:text-6xl font-thin tracking-[0.1em]"
                    >
                      {slide.title}
                    </motion.h1>
                  ) : (
                    <motion.h2
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="text-3xl md:text-6xl font-thin tracking-[0.1em]"
                    >
                      {slide.title}
                    </motion.h2>
                  )}

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-sm md:text-base text-white/90 mt-6 max-w-xl mx-auto leading-relaxed"
                  >
                    Discover authentic Ayurvedic products, organic wellness
                    solutions, herbal remedies, and holistic health guidance at
                    Aumveda Wellness.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="flex justify-center gap-4 mt-8 flex-wrap"
                  >
                    <TransitionLink
                      href="/about#contact"
                      className="px-8 py-3 border border-white text-sm tracking-[0.25em] uppercase hover:bg-white hover:text-black transition"
                    >
                      Shop Now
                    </TransitionLink>

                    <TransitionLink
                      href="/#categories"
                      className="px-8 py-3 bg-white text-black text-sm tracking-[0.25em] uppercase hover:opacity-80 transition"
                    >
                      Explore Categories
                    </TransitionLink>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
