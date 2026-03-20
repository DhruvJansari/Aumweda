"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TransitionLink from "../TransitionLink";

gsap.registerPlugin(ScrollTrigger);

export default function WellnessGuidance() {
  const sectionRef = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);
  const contentRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
  const servicesRef = useRef([]);
  const ctaRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      title: "Product Consultation",
      desc: "Our trained wellness advisors help you choose the right Ayurvedic medicines, herbal supplements, and organic wellness products tailored to your unique health profile and lifestyle.",
      num: "01",
    },
    {
      title: "Wellness Guidance",
      desc: "We guide you in building sustainable habits rooted in Ayurveda — including natural skincare routines, organic nutrition, seasonal wellness practices, and holistic lifestyle tips.",
      num: "02",
    },
    {
      title: "Pan-India Delivery",
      desc: "From major metropolitan cities to smaller towns, Aumveda Wellness delivers authentic organic and Ayurvedic products safely and reliably across India.",
      num: "03",
    },
  ];

  useEffect(() => {
    let triggers = [];
    const ctx = gsap.context(() => {
      // ── Parallax: image moves slower than scroll, NO overflow bleed ──
      gsap.to(imgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
          onUpdate: (self) => {
            if (!triggers.includes(self)) triggers.push(self);
          },
        },
      });

      // ── Image wrapper reveal (clip from bottom) ──
      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: imgWrapRef.current,
            start: "top 50%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // ── Heading ──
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

      // ── Divider line ──
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left" },
        {
          scaleX: 1,
          duration: 0.7,
          ease: "power2.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            onEnter: (self) => triggers.push(self),
          },
        },
      );

      // ── Body paragraphs ──
      const paras = contentRef.current?.querySelectorAll(".wg-para");
      paras?.forEach((p, i) => {
        gsap.fromTo(
          p,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.12,
            ease: "power2.out",
            scrollTrigger: {
              trigger: p,
              start: "top 88%",
              onEnter: (self) => triggers.push(self),
            },
          },
        );
      });

      // ── Services — one by one ──
      servicesRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.65,
            ease: "power3.out",
            delay: i * 0.15,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              onEnter: (self) => triggers.push(self),
            },
          },
        );
      });

      // ── CTA ──
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 92%",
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
      id="wellness-guidance"
      ref={sectionRef}
      className="w-full py-28 px-6 relative overflow-hidden"
      style={{
        background: `
    radial-gradient(circle at 20% 40%, rgba(47,79,63,0.05), transparent 50%),
    radial-gradient(circle at 80% 60%, rgba(74,140,98,0.06), transparent 50%),
    #edf2ed
  `,
      }}
    >
      {/* Hand-drawn texture overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.6] mix-blend-multiply z-0">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="sketchPattern"
              width="140"
              height="140"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M10 20 Q40 0 80 20 T150 20"
                stroke="#2f4f3f"
                strokeWidth="0.5"
                fill="none"
                opacity="0.35"
              />
              <path
                d="M0 90 Q30 70 70 90 T140 90"
                stroke="#2f4f3f"
                strokeWidth="0.5"
                fill="none"
                opacity="0.25"
              />
              <path
                d="M30 130 Q60 110 100 130"
                stroke="#2f4f3f"
                strokeWidth="0.4"
                fill="none"
                opacity="0.2"
              />
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#sketchPattern)" />
        </svg>
      </div>
      {/* <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cinzel:wght@400;500;700&display=swap');

        .wg-service {
          border-top: 1px solid rgba(47,79,63,0.12);
          transition: border-color 0.4s ease;
          opacity: 0;
        }
        .wg-service:last-child { border-bottom: 1px solid rgba(47,79,63,0.12); }
        .wg-service.wg-open { border-color: rgba(47,79,63,0.3); }

        .wg-bar {
          width: 0;
          height: 1px;
          background: #2f4f3f;
          transition: width 0.5s cubic-bezier(0.65,0,0.35,1);
        }
        .wg-service.wg-open .wg-bar { width: 32px; }

        .wg-cta {
          position: relative;
          overflow: hidden;
          display: inline-block;
        }
        .wg-cta-fill {
          position: absolute;
          inset: 0;
          background: #2f4f3f;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.45s cubic-bezier(0.77,0,0.18,1);
        }
        .wg-cta:hover .wg-cta-fill { transform: scaleX(1) }
        .wg-cta-label {
          position: relative;
          z-index: 1;
          color: #2f4f3f;
          transition: color 0.35s ease;
        }
      `}</style> */}

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* ── LEFT: Image with fixed parallax ── */}
        <div
          ref={imgWrapRef}
          className="relative overflow-hidden"
          style={{ clipPath: "inset(200% 0% 0% 0%)" }}
        >
          {/* Decorative border frame */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ margin: "16px" }}
          />

          <div className="overflow-hidden" style={{ height: "650px" }}>
            <img
              ref={imgRef}
              src="https://images.unsplash.com/photo-1568405594151-c382f8fe9fc6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Wellness Guidance"
              className="w-full object-cover"
              style={{ height: "calc(100% + 100px)", marginTop: "-40px" }}
            />
          </div>

          {/* Floating badge */}
          <div
            className="absolute bottom-8 left-8 z-20 px-5 py-3"
            style={{ background: "#2f4f3f" }}
          >
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "17px",
                fontWeight: 600,
                color: "#fff",
                letterSpacing: "0.04em",
              }}
            >
              Pure Wellness
            </p>
          </div>
        </div>

        {/* ── RIGHT: Content ── */}
        <div ref={contentRef}>
          {/* Eyebrow */}
          <p
            className="wg-para mb-4 text-[9px] tracking-[0.55em] uppercase"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "rgba(47,79,63,45)",
              opacity: 100,
            }}
          >
            What We Offer
          </p>

          {/* Heading */}
          <div ref={headingRef} style={{ opacity: 0 }}>
            <h2
              className="text-[#2f4f3f] leading-[1.1] mb-2"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2rem, 3vw, 3.4rem)",
                fontWeight: 700,
                letterSpacing: "0.002em",
              }}
            >
              Wellness,{" "}
              <em
                style={{
                  fontWeight: 600,
                  color: "#4a8c62",
                }}
              >
                Delivered{" "}
              </em>
              to You
            </h2>
          </div>

          {/* Divider */}
          <div
            ref={lineRef}
            className="mb-7 mt-5"
            style={{
              height: "1px",
              width: "48px",
              background: "rgba(47,79,63,0.35)",
              transform: "scaleX(0)",
              transformOrigin: "left",
            }}
          />

          {/* Body */}
          <p
            className="wg-para mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px",
              fontWeight: 600,
              color: "rgba(47,79,63,80)",
              lineHeight: 1.8,
              opacity: 0,
            }}
          >
            Need guidance on the right product? Our expert wellness consultants
            are here to help you make informed choices — because your health
            deserves personalised attention.
          </p>

          <p
            className="wg-para mb-10"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16px",
              fontWeight: 600,
              fontStyle: "italic",
              color: "rgba(47,79,63,6)",
              lineHeight: 1.8,
              opacity: 0,
            }}
          >
            At Aumveda Wellness, we go beyond product delivery — supporting your
            complete journey from discovery to daily practice.
          </p>

          {/* Services accordion-style */}
          <div className="mb-10">
            {services.map((service, i) => {
              const isOpen = activeService === i;
              return (
                <div
                  key={i}
                  ref={(el) => (servicesRef.current[i] = el)}
                  className={`wg-service${isOpen ? " wg-open" : ""} py-5 cursor-pointer`}
                  onClick={() => setActiveService(isOpen ? null : i)}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-4 mb-1">
                        <h4
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "19px",
                            fontWeight: 700,
                            color: "#2f4f3f",
                            letterSpacing: "0.02em",
                            lineHeight: 1.2,
                          }}
                        >
                          {service.title}
                        </h4>
                        <span
                          style={{
                            color: "rgba(47,79,63,0.4)",
                            fontSize: "18px",
                            lineHeight: 1,
                            transition: "transform 0.35s ease",
                            transform: isOpen
                              ? "rotate(45deg)"
                              : "rotate(0deg)",
                            display: "block",
                          }}
                        >
                          +
                        </span>
                      </div>

                      {/* Expanding bar */}
                      <div className="wg-bar mb-0" />

                      {/* Collapsible desc */}
                      <div
                        style={{
                          maxHeight: isOpen ? "120px" : "0px",
                          overflow: "hidden",
                          transition:
                            "max-height 0.45s cubic-bezier(0.22,1,0.36,1)",
                        }}
                      >
                        <p
                          className="mt-3"
                          style={{
                            fontFamily: "'Cormorant Garamond', serif",
                            fontSize: "15px",
                            fontWeight: 400,
                            color: "rgba(47,79,63,65)",
                            lineHeight: 1.75,
                          }}
                        >
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div ref={ctaRef} style={{ opacity: 0 }}>
            <TransitionLink
              href="/about#contact"
              className="wg-cta relative inline-block overflow-hidden"
            >
              {/* Fill */}
              <span className="wg-cta-fill absolute inset-0 z-0" />

              {/* Label */}
              <span className="wg-cta-label relative z-10 px-9 py-3.5 border border-[#2f4f3f] inline-block">
                Get Wellness Advice
              </span>
            </TransitionLink>

            <p
              className="mt-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "13px",
                fontStyle: "italic",
                color: "rgba(47,79,63,45)",
                lineHeight: 1.7,
              }}
            >
              Your health is our highest priority — products that are safe,
              genuine, and aligned with holistic wellness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
