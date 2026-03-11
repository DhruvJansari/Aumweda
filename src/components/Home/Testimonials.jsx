"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";

export default function Testimonials() {
  const testimonials = [
    {
      text: "I've struggled with digestive issues for years, and nothing seemed to help — until I discovered Aumveda's Ayurvedic remedies. Within a few weeks of following the wellness guidance and using the recommended herbal supplements, I noticed a real difference.",
      name: "Ananya R.",
      city: "Bengaluru",
    },
    {
      text: "As someone who's been trying to make the switch to organic living, Aumveda Wellness has been a game-changer. From organic food to natural skincare, everything is authentic and beautifully packaged.",
      name: "Rohan S.",
      city: "Mumbai",
    },
    {
      text: "I was sceptical about traditional medicine at first, but the team at Aumveda walked me through the right Ayurvedic products for my skin. My complexion has improved dramatically.",
      name: "Meera K.",
      city: "Chennai",
    },
  ];

  return (
    <section id="testimonials" className="w-full py-20 px-6 bg-[#eef3ef]">
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.5 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <h2 className="text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]">
          CUSTOMER SPOTLIGHT
        </h2>

        <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-4"></div>

        <p className="mt-4 text-sm text-[#2f4f3f]/80">
          Real wellness journeys. Real results. Hear from the growing community
          of Aumveda Wellness customers who have embraced organic and Ayurvedic
          living.
        </p>
      </motion.div>

      {/* Slider */}
      <div className="max-w-4xl mx-auto border-t p-6">
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-center px-6"
              >
                {/* Quote */}
                <motion.p
                  animate={{
                    y: [0, -6, 0],
                    scale: [1, 1.01, 1],
                  }}
                  transition={{
                    duration: 2.4,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  className="text-lg md:text-xl text-[#2f4f3f]/90 italic leading-relaxed mb-8 will-change-transform"
                >
                  "{item.text}"
                </motion.p>

                {/* Name */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm tracking-[0.1em] uppercase text-[#2f4f3f]"
                >
                  {item.name} • {item.city}
                </motion.div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
