"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Hero() {
  //   const slides = [
  //     {
  //       title: "CUSTOMISED SKINCARE",
  //       subtitle: "The perfect formula. Uniquely yours.",
  //       image:
  //         "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop",
  //       button: "Customise Now",
  //     },
  //     {
  //       title: "AYURVEDIC WELLNESS",
  //       subtitle: "Pure ingredients for natural beauty.",
  //       image:
  //         "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=2070&auto=format&fit=crop",
  //       button: "Explore Now",
  //     },
  //     {
  //       title: "NATURAL INGREDIENTS",
  //       subtitle: "Crafted with ancient Ayurvedic wisdom.",
  //       image:
  //         "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop",
  //       button: "Discover",
  //     },
  //   ];
  const slides = [
    {
      title: "ROOT YOURSELF IN NATURE",
      subtitle: "Rise in Wellness",
      image:
        "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=2070&auto=format&fit=crop",
      button: "Shop Now",
    },
    {
      title: "AYURVEDA FOR MODERN LIFE",
      subtitle: "Ancient wisdom for everyday wellness",
      image:
        "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=2070&auto=format&fit=crop",
      button: "Explore Categories",
    },
    {
      title: "ORGANIC LIVING STARTS HERE",
      subtitle: "Pure ingredients. Sustainable choices.",
      image:
        "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
      button: "Discover Products",
    },
  ];
  return (
    <section className="w-full">
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-[55vh] md:h-[65vh]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full overflow-hidden">
              {/* Image */}
              <img
                src={slide.image}
                alt=""
                className="w-full h-full object-cover scale-105"
              />

              {/* Soft overlay */}
              <div className="absolute inset-0 bg-black/25"></div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white max-w-2xl px-6">
                  <p className="text-xs md:text-sm tracking-[0.35em] uppercase mb-4">
                    {slide.subtitle}
                  </p>

                  <h1 className="text-3xl md:text-6xl font-thin tracking-[0.1em]">
                    {slide.title}
                  </h1>

                  <p className="text-sm md:text-base text-white/90 mt-6 max-w-xl mx-auto leading-relaxed">
                    Welcome to Aumveda Wellness — India's trusted e-commerce
                    destination for Ayurveda, organic living, and holistic
                    health.
                  </p>

                  <div className="flex justify-center gap-4 mt-8 flex-wrap">
                    <button className="px-8 py-3 border border-white text-sm tracking-[0.25em] uppercase hover:bg-white hover:text-black transition">
                      Shop Now
                    </button>

                    <button className="px-8 py-3 bg-white text-black text-sm tracking-[0.25em] uppercase hover:opacity-80 transition">
                      Explore Categories
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
