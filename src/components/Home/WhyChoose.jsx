"use client";

import { FaLeaf } from "react-icons/fa";
import { GiMeditation } from "react-icons/gi";
import { FaGlobeAsia } from "react-icons/fa";
import { FaBoxOpen } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function WhyChoose() {
  const [active, setActive] = useState(null);
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);
  const cardsRef = useRef([]);

  const features = [
    {
      title: "100% Natural & Certified Organic",
      desc: "Every product meets strict standards for purity, sustainability, and effectiveness.",
      icon: FaLeaf,
      num: "I",
    },
    {
      title: "Powered by Ayurveda",
      desc: "Time-honoured Ayurvedic knowledge combined with modern wellness practices.",
      icon: GiMeditation,
      num: "II",
    },
    {
      title: "Eco-Conscious Living",
      desc: "From organic clothing to eco-friendly essentials, we support sustainable lifestyles.",
      icon: FaGlobeAsia,
      num: "III",
    },
    {
      title: "Delivery Across India",
      desc: "Your wellness journey is just a click away with reliable nationwide delivery.",
      icon: FaBoxOpen,
      num: "IV",
    },
  ];

  useEffect(() => {
    let triggers = [];
    let ctx;

    const timeout = setTimeout(() => {
      ScrollTrigger.refresh(); // sync after pinned section

      ctx = gsap.context(() => {
        // ── Title animation ─────────────────────────────
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 90%",
              once: true,
              onEnter: (self) => triggers.push(self), // ✅ track
            },
          },
        );

        // ── Line animation ─────────────────────────────
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            ease: "power2.out",
            delay: 0.3,
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 90%",
              once: true,
              onEnter: (self) => triggers.push(self), // ✅ track
            },
          },
        );

        // ── Cards animation ─────────────────────────────
        cardsRef.current.forEach((card, i) => {
          if (!card) return;

          const num = card.querySelector(".wc-num");
          const icon = card.querySelector(".wc-icon");
          const divider = card.querySelector(".wc-divider-el");
          const title = card.querySelector(".wc-title");
          const desc = card.querySelector(".wc-desc");

          gsap.set(card, {
            opacity: 0,
            x: -30,
            clipPath: "inset(0% 100% 0% 0%)",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              invalidateOnRefresh: true,
              onEnter: (self) => triggers.push(self), // ✅ track
            },
            delay: i * 0.18,
          });

          tl.to(card, {
            opacity: 1,
            x: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.75,
            ease: "power3.out",
          })
            .fromTo(num, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, "-=0.3")
            .fromTo(icon, { opacity: 0, y: 10 }, { opacity: 1, y: 0 }, "-=0.2")
            .fromTo(
              divider,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.4 },
              "-=0.2",
            )
            .fromTo(title, { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, "-=0.2")
            .fromTo(desc, { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, "-=0.15");
        });
      }, sectionRef);
    }, 100);

    return () => {
      clearTimeout(timeout);

      if (ctx) ctx.revert();

      // ✅ kill all triggers created in this component
      triggers.forEach((t) => {
        if (t && t.kill) t.kill();
      });
    };
  }, []);

  return (
    <section
      id="whychoose"
      ref={sectionRef}
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 30%, rgba(255,255,255,0.05), transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(0,0,0,0.2), transparent 60%),
          url("https://www.transparenttextures.com/patterns/green-dust-and-scratches.png"),
          #2f4f3f
        `,
        backgroundBlendMode: "overlay",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Cinzel:wght@400;500;700&display=swap');

        .wc-card {
          border: 1px solid rgba(255,255,255,0.1);
          transition: border-color 0.4s ease, background 0.4s ease;
          cursor: default;
          opacity: 0;
        }
        .wc-card.wc-active {
          border-color: rgba(255,255,255,0.28);
          background: rgba(255,255,255,0.05);
        }
        .wc-fill {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 0;
          background: rgba(255,255,255,0.04);
          transition: height 0.5s cubic-bezier(0.22,1,0.36,1);
        }
        .wc-card.wc-active .wc-fill {
          height: 100%;
        }
        .wc-divider-el {
          width: 24px;
          height: 1px;
          background: rgba(201,216,182,0.45);
          transition: width 0.5s cubic-bezier(0.65,0,0.35,1);
          transform: scaleX(0);
          transform-origin: left;
        }
        .wc-card.wc-active .wc-divider-el {
          width: 100%;
        }
      `}</style>

      {/* Section header */}
      <div
        ref={titleRef}
        className="text-center max-w-xl mx-auto mb-20"
        style={{ opacity: 0 }}
      >
        <p
          className="mb-5 text-[9px] tracking-[0.55em] uppercase"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "rgba(201,216,182,0.5)",
          }}
        >
          Our Promise
        </p>

        <h2
          className="text-white leading-[1.15] mb-6"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.4rem, 5vw, 3.6rem)",
            fontWeight: 600,
            letterSpacing: "0.03em",
          }}
        >
          Why Choose{" "}
          <em
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              color: "#c9d8b6",
            }}
          >
            Aumveda
          </em>
        </h2>

        <div
          ref={lineRef}
          className="h-px w-12 mx-auto mb-6"
          style={{
            background: "rgba(201,216,182,0.4)",
            transform: "scaleX(0)",
            transformOrigin: "center",
          }}
        />

        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "18px",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.75,
          }}
        >
          Thoughtfully selected to support your journey toward health, balance,
          and sustainable living.
        </p>
      </div>

      {/* Cards grid */}
      <div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        style={{
          border: "1px solid rgba(255,255,255,0.08)",
          gap: "1px",
          background: "rgba(255,255,255,0.08)",
        }}
      >
        {features.map((feat, i) => {
          const Icon = feat.icon;
          const isActive = active === i;

          return (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className={`wc-card${isActive ? " wc-active" : ""} relative overflow-hidden bg-[#2f4f3f] p-9 flex flex-col`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="wc-fill" />

              {/* Roman numeral */}
              <span
                className="wc-num block mb-8 relative z-10"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "11px",
                  letterSpacing: "0.3em",
                  color: "rgba(201,216,182,0.3)",
                }}
              >
                {feat.num}
              </span>

              {/* Icon */}
              <div className="wc-icon mb-7 relative z-10">
                <Icon
                  style={{
                    fontSize: "24px",
                    color: isActive ? "#c9d8b6" : "rgba(255,255,255,0.45)",
                    transition: "color 0.35s ease, transform 0.4s ease",
                    transform: isActive ? "translateY(-4px)" : "translateY(0)",
                    display: "block",
                  }}
                />
              </div>

              {/* Expanding line */}
              <div className="wc-divider-el mb-7 relative z-10" />

              {/* Title */}
              <h3
                className="wc-title mb-4 relative z-10"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "21px",
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.25,
                  letterSpacing: "0.01em",
                }}
              >
                {feat.title}
              </h3>

              {/* Description */}
              <p
                className="wc-desc relative z-10"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  color: isActive
                    ? "rgba(255,255,255,0.7)"
                    : "rgba(255,255,255,0.45)",
                  lineHeight: 1.8,
                  transition: "color 0.35s ease",
                }}
              >
                {feat.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
