"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
  const subRef = useRef(null);
  const sliderRef = useRef(null);
  const quoteMarkRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      text: "I've struggled with digestive issues for years, and nothing seemed to help — until I discovered Aumveda's Ayurvedic remedies. Within a few weeks of following the wellness guidance and using the recommended herbal supplements, I noticed a real difference.",
      name: "Ananya R.",
      city: "Bengaluru",
      initial: "A",
    },
    {
      text: "As someone who's been trying to make the switch to organic living, Aumveda Wellness has been a game-changer. From organic food to natural skincare, everything is authentic and beautifully packaged.",
      name: "Rohan S.",
      city: "Mumbai",
      initial: "R",
    },
    {
      text: "I was sceptical about traditional medicine at first, but the team at Aumveda walked me through the right Ayurvedic products for my skin. My complexion has improved dramatically.",
      name: "Meera K.",
      city: "Chennai",
      initial: "M",
    },
  ];

  useEffect(() => {
    let triggers = [];
    const ctx = gsap.context(() => {
      // Eyebrow
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: eyebrowRef.current,
            start: "top 88%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // Giant quote mark
      gsap.fromTo(
        quoteMarkRef.current,
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // Heading
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // Line draw
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "center" },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power2.out",
          delay: 0.25,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // Subtitle
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: subRef.current,
            start: "top 90%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // Slider reveal
      gsap.fromTo(
        sliderRef.current,
        { opacity: 0, y: 50, clipPath: "inset(20% 0% 0% 0%)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sliderRef.current,
            start: "top 85%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();

      triggers.forEach((t) => {
        if (t && t.kill) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="w-full py-15 px-6 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 50% 0%, rgba(47,79,63,0.08), transparent 60%),
          radial-gradient(circle at 10% 90%, rgba(47,79,63,0.05), transparent 40%),
          url("https://www.transparenttextures.com/patterns/rice-paper-2.png"),
          #f0f5f0
        `,
        backgroundBlendMode: "multiply",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Cinzel:wght@400;500;700&display=swap');

        .tm-slide-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.25rem, 2.8vw, 1.75rem);
          font-weight: 600;
          font-style: italic;
          color: rgba(47,79,63,0.88);
          line-height: 1.75;
          letter-spacing: 0.01em;
        }
        .tm-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(47,79,63,0.2);
          transition: background 0.3s, transform 0.3s;
          cursor: pointer;
          border: none;
          padding: 0;
        }
        .tm-dot.active {
          background: #2f4f3f;
          transform: scale(1.4);
        }
        .tm-avatar {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: #2f4f3f;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .swiper { overflow: visible !important; }
      `}</style>

      {/* Decorative corner lines */}
      <div
        className="absolute top-10 left-10 w-12 h-12 pointer-events-none opacity-20"
        style={{
          borderTop: "1px solid #2f4f3f",
          borderLeft: "1px solid #2f4f3f",
        }}
      />
      <div
        className="absolute bottom-10 right-10 w-12 h-12 pointer-events-none opacity-20"
        style={{
          borderBottom: "1px solid #2f4f3f",
          borderRight: "1px solid #2f4f3f",
        }}
      />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative">
        {/* Giant ghost quote mark */}
        <div
          ref={quoteMarkRef}
          className="absolute left-1/2 -translate-x-1/2 -top-4 pointer-events-none select-none"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(100px, 18vw, 180px)",
            fontWeight: 700,
            color: "rgba(47,79,63,0.05)",
            lineHeight: 1,
            opacity: 0,
          }}
        >
          "
        </div>

        <p
          ref={eyebrowRef}
          className="mb-4 text-[9px] tracking-[0.55em] uppercase relative z-10"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "rgba(47,79,63,45)",
            opacity: 0,
          }}
        >
          Customer Spotlight
        </p>

        <h2
          ref={headingRef}
          className="text-[#2f4f3f] leading-tight mb-2 relative z-10"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            letterSpacing: "0.03em",
            opacity: 0,
          }}
        >
          Real Journeys,{" "}
          <em style={{ fontWeight: 800, color: "#4a8c62" }}>Real Results</em>
        </h2>

        <div
          ref={lineRef}
          className="mx-auto mb-6"
          style={{
            height: "1px",
            width: "48px",
            background: "rgba(47,79,63,0.3)",
            transform: "scaleX(0)",
            transformOrigin: "center",
          }}
        />

        <p
          ref={subRef}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "20px",
            fontWeight: 600,
            fontStyle: "italic",
            color: "rgba(47,79,63,65)",
            lineHeight: 1.75,
            opacity: 0,
          }}
        >
          Hear from the growing community of Aumveda Wellness customers who have
          embraced organic and Ayurvedic living.
        </p>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="max-w-3xl mx-auto relative"
        style={{ opacity: 0 }}
      >
        {/* Top rule */}
        <div className="flex items-center gap-4 mb-2">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(47,79,63,0.12)" }}
          />
          <span style={{ color: "rgba(47,79,63,0.2)", fontSize: "10px" }}>
            ✦
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(47,79,63,0.12)" }}
          />
        </div>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          style={{ overflow: "hidden" }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="text-center px-4 pb-2">
                {/* Quote text */}
                <p className="tm-slide-quote mb-5">&ldquo;{item.text}&rdquo;</p>

                {/* Author row */}
                <div className="flex items-center justify-center gap-4">
                  {/* Avatar circle */}
                  <div className="tm-avatar">
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#c9d8b6",
                      }}
                    >
                      {item.initial}
                    </span>
                  </div>

                  <div className="text-left">
                    <p
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "11px",
                        fontWeight: 500,
                        letterSpacing: "0.2em",
                        color: "#2f4f3f",
                      }}
                    >
                      {item.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "13px",
                        fontStyle: "italic",
                        color: "rgba(47,79,63,0.5)",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {item.city}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Bottom rule */}
        <div className="flex items-center gap-4 mt-10">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(47,79,63,0.12)" }}
          />
          <span style={{ color: "rgba(47,79,63,0.2)", fontSize: "10px" }}>
            ✦
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(47,79,63,0.12)" }}
          />
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-3 mt-4">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className={`tm-dot${activeIndex === i ? " active" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
