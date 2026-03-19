"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FAQPreview() {
  const [active, setActive] = useState(null);
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const lineRef = useRef(null);
  const faqRefs = useRef([]);

  const faqs = [
    {
      q: "Are all products 100% organic and natural?",
      a: "Every product is carefully vetted to ensure purity and authenticity. We partner only with certified organic and ethically sourced suppliers.",
    },
    {
      q: "Do you offer certified Ayurvedic medicines?",
      a: "Our Ayurvedic medicines are sourced from licensed practitioners and certified manufacturers complying with applicable regulatory standards in India.",
    },
    {
      q: "Are herbal supplements safe for daily use?",
      a: "Made from traditionally used natural ingredients — we recommend consulting our wellness advisors before starting any new supplement regimen.",
    },
    {
      q: "Do you deliver across all of India?",
      a: "Yes. Doorstep delivery across India, including major cities and smaller towns through our reliable delivery network.",
    },
    {
      q: "How long does delivery take?",
      a: "Standard delivery takes 4–7 business days. Expedited options may be available at checkout depending on your location.",
    },
    {
      q: "What is the product consultation service?",
      a: "Our trained wellness advisors help you choose the best Ayurvedic, herbal, or organic products tailored to your specific wellness needs.",
    },
  ];

  useEffect(() => {
    let triggers = [];

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 36 },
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

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "center" },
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

      faqRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            delay: i * 0.07,
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              onEnter: (self) => triggers.push(self),
            },
          },
        );
      });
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
      id="faq"
      ref={sectionRef}
      className="w-full py-15 px-6 relative overflow-hidden"
      style={{
        background: `
      radial-gradient(circle at 20% 30%, rgba(47,79,63,0.03), transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(47,79,63,0.04), transparent 60%),
      url("https://www.transparenttextures.com/patterns/paper.png"),
      #ffffff
    `,
        backgroundBlendMode: "multiply",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Cinzel:wght@400;500&display=swap');

        .faq-row { opacity: 0; border-bottom: 1px solid rgba(47,79,63,0.1); }
        .faq-row:first-child { border-top: 1px solid rgba(47,79,63,0.1); }

        .faq-btn {
          width: 100%; background: none; border: none; cursor: pointer;
          display: flex; align-items: center; gap: 18px;
          padding: 20px 0; text-align: left;
        }
        .faq-num {
          font-family: 'Cinzel', serif;
          font-size: 9px; letter-spacing: 0.28em;
          color: rgba(47,79,63,0.22);
          min-width: 26px; flex-shrink: 0;
          transition: color 0.3s;
        }
        .faq-row.open .faq-num { color: #4a8c62; }
        .faq-q {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(17px, 2vw, 20px);
          font-weight: 700; color: #2f4f3f;
          letter-spacing: 0.01em; line-height: 1.3;
          flex: 1;
        }
        .faq-icon-wrap {
          width: 28px; height: 28px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        .faq-icon-line {
          position: absolute;
          background: rgba(47,79,63,0.4);
          border-radius: 2px;
          transition: background 0.3s, transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .faq-h { width: 14px; height: 1.5px; }
        .faq-v { width: 1.5px; height: 14px; }
        .faq-row.open .faq-icon-line { background: #2f4f3f; }
        .faq-row.open .faq-v { transform: scaleY(0); }

        .faq-a-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(16px, 1.6vw, 18px);
          font-weight: 600; font-style: italic;
          color: rgba(47,79,63,62);
          line-height: 1.85; padding-bottom: 18px;
          padding-left: 44px;
        }
      `}</style>

      {/* SVG botanical — large faded leaf cluster, top-right */}
      <svg
        aria-hidden="true"
        className="absolute top-0 right-0 pointer-events-none"
        width="340"
        height="340"
        viewBox="0 0 340 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.045 }}
      >
        <path
          d="M280 20 C200 60 160 140 180 240 C200 340 300 320 320 220 C340 120 320 40 280 20Z"
          fill="#2f4f3f"
        />
        <path
          d="M300 30 C240 80 230 160 260 230"
          stroke="#2f4f3f"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M260 80 C240 90 235 110 245 125"
          stroke="#2f4f3f"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M250 120 C228 130 222 152 234 168"
          stroke="#2f4f3f"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M240 160 C220 168 215 188 228 202"
          stroke="#2f4f3f"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M180 60 C130 90 110 160 140 220 C160 260 220 250 230 190 C240 130 210 70 180 60Z"
          fill="#2f4f3f"
        />
        <path
          d="M190 70 C155 110 148 175 168 215"
          stroke="#fff"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* SVG botanical — small sprig, bottom-left */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 pointer-events-none"
        width="200"
        height="200"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.09 }}
      >
        <path
          d="M30 180 C50 140 80 100 120 80"
          stroke="#2f4f3f"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M60 150 C50 130 60 110 80 108"
          stroke="#2f4f3f"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M85 120 C72 102 78 82 96 78"
          stroke="#2f4f3f"
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse
          cx="80"
          cy="108"
          rx="18"
          ry="10"
          fill="#2f4f3f"
          transform="rotate(-30 80 108)"
        />
        <ellipse
          cx="96"
          cy="78"
          rx="14"
          ry="8"
          fill="#2f4f3f"
          transform="rotate(-45 96 78)"
        />
        <ellipse
          cx="55"
          cy="148"
          rx="16"
          ry="9"
          fill="#2f4f3f"
          transform="rotate(-15 55 148)"
        />
      </svg>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headingRef} className="mb-12" style={{ opacity: 0 }}>
          <p
            className="mb-3 text-[9px] tracking-[0.55em] uppercase"
            style={{
              fontFamily: "'Cinzel', serif",
              color: "rgba(47,79,63,38)",
            }}
          >
            Have Questions?
          </p>

          <h2
            className="text-[#2f4f3f] leading-tight mb-5"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontWeight: 700,
              letterSpacing: "0.03em",
            }}
          >
            Frequently{" "}
            <em style={{ fontWeight: 600, color: "#4a8c62" }}>Asked</em>
          </h2>

          <div
            ref={lineRef}
            style={{
              height: "1px",
              width: "40px",
              background: "rgba(47,79,63,60)",
              transform: "scaleX(0)",
              transformOrigin: "center",
            }}
          />
        </div>

        {/* FAQ List */}
        <div>
          {faqs.map((faq, i) => {
            const isOpen = active === i;
            return (
              <div
                key={i}
                ref={(el) => (faqRefs.current[i] = el)}
                className={`faq-row${isOpen ? " open" : ""}`}
              >
                <button
                  className="faq-btn"
                  onClick={() => setActive(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="faq-q">{faq.q}</span>
                  <span className="faq-icon-wrap">
                    <span className="faq-icon-line faq-h" />
                    <span className="faq-icon-line faq-v" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p className="faq-a-text">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Footer note — no CTA */}
        <p
          className="mt-10 text-center"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "14px",
            fontStyle: "italic",
            color: "rgba(47,79,63,68)",
            letterSpacing: "0.04em",
          }}
        >
          Still have questions? Reach us at{" "}
          <a
            href="mailto:support@aumvedawellness.com"
            style={{
              color: "rgba(47,79,63,6)",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            support@aumvedawellness.com
          </a>
        </p>
      </div>
    </section>
  );
}
