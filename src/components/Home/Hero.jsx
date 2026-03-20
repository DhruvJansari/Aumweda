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
        "https://images.unsplash.com/photo-1568236772495-86564bc7920c?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    <section id="home" className="w-full overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Cinzel:wght@500;700&display=swap');
        .hero-swiper,
        .hero-swiper .swiper-wrapper,
        .hero-swiper .swiper-slide { height: 82vh !important; }
      `}</style>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="hero-swiper w-full overflow-hidden"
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
              <div className="absolute inset-0 bg-black/10" />

              {/* Vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]" />

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white max-w-3xl px-6">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-[10px] md:text-xs tracking-[0.45em] uppercase mb-5 text-white/80 font-semibold"
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="w-12 h-[1px] bg-white/50 mx-auto mb-5"
                  />

                  {index === 0 ? (
                    <motion.h1
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9, delay: 0.1 }}
                      className="text-4xl md:text-[4.5rem] font-semibold tracking-[0.06em] leading-[1.1]"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {slide.title}
                    </motion.h1>
                  ) : (
                    <motion.h2
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.9, delay: 0.1 }}
                      className="text-4xl md:text-[4.5rem] font-semibold tracking-[0.06em] leading-[1.1]"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {slide.title}
                    </motion.h2>
                  )}

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-sm md:text-base text-white/85 mt-6 max-w-xl mx-auto leading-relaxed font-medium tracking-wide"
                  >
                    Discover authentic Ayurvedic products, organic wellness
                    solutions, herbal remedies, and holistic health guidance at
                    Aumveda Wellness.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="flex justify-center gap-4 mt-9 flex-wrap"
                  >
                    <TransitionLink
                      href="/about#contact"
                      className="px-8 py-3 border border-white text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-all duration-300"
                      style={{ fontFamily: "'Cinzel', serif" }}
                    >
                      Shop Now
                    </TransitionLink>

                    <TransitionLink
                      href="/#categories"
                      className="px-8 py-3 bg-white text-black text-[11px] font-bold tracking-[0.3em] uppercase hover:opacity-80 transition-all duration-300"
                      style={{ fontFamily: "'Cinzel', serif" }}
                    >
                      Explore Categories
                    </TransitionLink>
                  </motion.div>
                </div>
              </div>

              {/* Scroll hint */}
              {index === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
                >
                  <span
                    className="text-white/35 text-[9px] tracking-[0.4em] uppercase"
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    Scroll
                  </span>
                  <motion.div
                    animate={{ y: [0, 7, 0] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-[1px] h-8 bg-gradient-to-b from-white/35 to-transparent"
                  />
                </motion.div>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
