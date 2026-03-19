"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TransitionLink from "./TransitionLink";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
  const bodyRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // SVG botanicals bloom in
      const svgEls = sectionRef.current.querySelectorAll(".cta-svg-el");
      gsap.fromTo(
        svgEls,
        { opacity: 0, scale: 0.88, transformOrigin: "center" },
        {
          opacity: 1,
          scale: 1.5,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        },
      );

      // Content stagger
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
      });
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 44, skewY: 1.5 },
          { opacity: 1, y: 0, skewY: 0, duration: 1, ease: "power4.out" },
          "-=0.25",
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "center" },
          { scaleX: 1, duration: 0.65, ease: "power2.out" },
          "-=0.45",
        )
        .fromTo(
          bodyRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
          "-=0.3",
        )
        .fromTo(
          btnRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.2",
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="w-full py-28 px-6 text-center overflow-hidden relative"
      style={{
        background: `
    url("https://www.transparenttextures.com/patterns/paper-fibers.png"),
    linear-gradient(120deg, rgba(47,79,63,0.08) 0%, transparent 40%),
    linear-gradient(300deg, rgba(74,140,98,0.06) 0%, transparent 50%),
    linear-gradient(180deg, #f4f7f4, #e8efe9)
  `,
        backgroundBlendMode: "multiply, overlay, overlay, normal",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Cinzel:wght@400;500;700&display=swap');

        /* Noise grain overlay */
        .cta-grain::after {
          content: '';
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.028'/%3E%3C/svg%3E");
          pointer-events: none; z-index: 0;
        }

        /* Button */
        .cta-pill {
          position: relative; display: inline-flex; align-items: center;
          gap: 14px; overflow: hidden; cursor: pointer;
          border: 1px solid rgba(47,79,63,0.35);
          padding: 14px 40px;
          transition: border-color 0.4s ease;
        }
        .cta-pill::before {
          content: '';
          position: absolute; inset: 0;
          background: #2f4f3f;
          clip-path: circle(0% at 50% 50%);
          transition: clip-path 0.65s cubic-bezier(0.22,1,0.36,1);
        }
        .cta-pill:hover { border-color: #2f4f3f; }
        .cta-pill:hover::before { clip-path: circle(140% at 50% 50%); }
        .cta-pill:hover .cta-pill-text { color: #c9d8b6; }
        .cta-pill:hover .cta-pill-arrow { transform: translateX(5px); color: #c9d8b6; }
        .cta-pill-text {
          position: relative; z-index: 1;
          font-family: 'Cinzel', serif; font-size: 14px;
          font-weight: 500; letter-spacing: 0.32em;
          color: #2f4f3f;
          transition: color 0.35s ease;
        }
        .cta-pill-arrow {
          position: relative; z-index: 1;
          font-size: 14px; color: rgba(47,79,63,0.5);
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), color 0.35s ease;
        }
      `}</style>

      {/* Grain layer */}
      <div className="cta-grain absolute inset-0 pointer-events-none" />

      <svg
        className="cta-svg-el absolute left-1/2 top-1/2 pointer-events-none"
        style={{ transform: "translate(-50%,-50%)", opacity: 0 }}
        width="740"
        height="740"
        viewBox="0 0 380 380"
      >
        {[...Array(6)].map((_, i) => {
          const angle = (i * 60 * Math.PI) / 180;
          const x = 190 + 120 * Math.cos(angle);
          const y = 190 + 120 * Math.sin(angle);

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="120"
              stroke="rgba(47,79,63,0.095)"
              fill="none"
            />
          );
        })}

        <circle cx="190" cy="190" r="180" fill="rgba(47,79,63,0.02)" />
      </svg>
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.09]">
        <svg width="500" height="500" viewBox="0 0 500 500">
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x = 250 + 140 * Math.cos(angle);
            const y = 250 + 140 * Math.sin(angle);

            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="140"
                stroke="#2f4f3f"
                fill="none"
              />
            );
          })}
        </svg>
      </div>
      <svg
        className="cta-svg-el absolute bottom-0 left-0 pointer-events-none"
        width="180"
        height="180"
        viewBox="0 0 180 180"
        style={{ opacity: 0 }}
      >
        {[...Array(10)].map((_, i) => (
          <circle
            key={i}
            cx={20 + i * 14}
            cy={140 - (i % 2) * 8}
            r="2.5"
            fill="rgba(47,79,63,0.08)"
          />
        ))}
      </svg>

      <svg
        className="cta-svg-el absolute bottom-0 right-0 pointer-events-none"
        width="180"
        height="180"
        viewBox="0 0 180 180"
        style={{ opacity: 0 }}
      >
        <line
          x1="40"
          y1="160"
          x2="140"
          y2="60"
          stroke="rgba(47,79,63,0.08)"
          strokeWidth="1"
        />

        <line
          x1="60"
          y1="160"
          x2="150"
          y2="80"
          stroke="rgba(47,79,63,0.08)"
          strokeWidth="0.8"
        />
      </svg>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-xl mx-auto">
        <p
          ref={eyebrowRef}
          className="mb-5 text-[9px] tracking-[0.6em] uppercase"
          style={{
            fontFamily: "'Cinzel', serif",
            color: "rgba(47,79,63,45)",
            opacity: 0,
          }}
        >
          Begin Today
        </p>

        <h2
          ref={headingRef}
          className="text-[#2f4f3f] leading-[1.1] mb-5"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.4rem, 5.5vw, 3.8rem)",
            fontWeight: 700,
            letterSpacing: "0.03em",
            opacity: 0,
          }}
        >
          Start Your{" "}
          <em style={{ fontWeight: 600, color: "#4a8c62" }}>Wellness</em>
          <br />
          Journey
        </h2>

        <div
          ref={lineRef}
          className="mx-auto mb-7"
          style={{
            height: "1px",
            width: "44px",
            background: "rgba(47,79,63,0.25)",
            transform: "scaleX(0)",
            transformOrigin: "center",
          }}
        />

        <p
          ref={bodyRef}
          className="mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "22px",
            fontWeight: 400,
            fontStyle: "italic",
            color: "rgba(47,79,63,65)",
            lineHeight: 1.85,
            opacity: 0,
          }}
        >
          Discover organic products, Ayurvedic remedies, herbal supplements, and
          eco-friendly essentials crafted for a balanced life.
        </p>

        <div ref={btnRef} style={{ opacity: 0 }}>
          <TransitionLink href="/about#contact">
            <span className="cta-pill">
              <span className="cta-pill-text">Shop Now</span>
              <span className="cta-pill-arrow">→</span>
            </span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
