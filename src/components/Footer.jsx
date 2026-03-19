"use client";

import TransitionLink from "@/components/TransitionLink";
import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  const socials = [
    { icon: Instagram, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Youtube, href: "#" },
    { icon: Linkedin, href: "#" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <footer className="w-full bg-[#2f4f3f] text-white pt-20 pb-10 px-5 sm:px-8 overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Cinzel:wght@400;500;700&display=swap');
      `}</style>

      {/* ── SVG: Large branching botanical — top left ── */}
      <svg
        className="absolute top-0 left-0 pointer-events-none select-none"
        width="320"
        height="320"
        viewBox="0 0 320 320"
        fill="none"
      >
        <path
          d="M20 300 C40 240 70 180 100 140 C130 100 160 80 180 40"
          stroke="rgba(201,216,182,0.14)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M100 140 C80 120 60 115 44 125"
          stroke="rgba(201,216,182,0.11)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M130 105 C108 95 98 78 108 62"
          stroke="rgba(201,216,182,0.11)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M158 65 C140 52 138 34 150 22"
          stroke="rgba(201,216,182,0.1)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="44"
          cy="124"
          rx="22"
          ry="12"
          fill="rgba(201,216,182,0.07)"
          transform="rotate(-40 44 124)"
        />
        <ellipse
          cx="108"
          cy="60"
          rx="18"
          ry="10"
          fill="rgba(201,216,182,0.07)"
          transform="rotate(-55 108 60)"
        />
        <ellipse
          cx="150"
          cy="20"
          rx="14"
          ry="8"
          fill="rgba(201,216,182,0.07)"
          transform="rotate(-65 150 20)"
        />
        <path
          d="M70 200 C52 185 48 165 60 152"
          stroke="rgba(201,216,182,0.09)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="58"
          cy="150"
          rx="20"
          ry="11"
          fill="rgba(201,216,182,0.06)"
          transform="rotate(-25 58 150)"
        />
      </svg>

      {/* ── SVG: Mirror botanical — top right ── */}
      <svg
        className="absolute top-0 right-0 pointer-events-none select-none"
        width="320"
        height="320"
        viewBox="0 0 320 320"
        fill="none"
      >
        <path
          d="M300 300 C280 240 250 180 220 140 C190 100 160 80 140 40"
          stroke="rgba(201,216,182,0.14)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M220 140 C240 120 260 115 276 125"
          stroke="rgba(201,216,182,0.11)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M190 105 C212 95 222 78 212 62"
          stroke="rgba(201,216,182,0.11)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M162 65 C180 52 182 34 170 22"
          stroke="rgba(201,216,182,0.1)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="276"
          cy="124"
          rx="22"
          ry="12"
          fill="rgba(201,216,182,0.07)"
          transform="rotate(40 276 124)"
        />
        <ellipse
          cx="212"
          cy="60"
          rx="18"
          ry="10"
          fill="rgba(201,216,182,0.07)"
          transform="rotate(55 212 60)"
        />
        <ellipse
          cx="170"
          cy="20"
          rx="14"
          ry="8"
          fill="rgba(201,216,182,0.07)"
          transform="rotate(65 170 20)"
        />
      </svg>

      {/* ── SVG: Small sprigs — bottom corners ── */}
      <svg
        className="absolute bottom-0 left-0 pointer-events-none select-none"
        width="160"
        height="160"
        viewBox="0 0 160 160"
        fill="none"
      >
        <path
          d="M20 150 C40 120 70 90 100 70"
          stroke="rgba(201,216,182,0.12)"
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse
          cx="60"
          cy="108"
          rx="16"
          ry="9"
          fill="rgba(201,216,182,0.06)"
          transform="rotate(-30 60 108)"
        />
        <ellipse
          cx="90"
          cy="80"
          rx="13"
          ry="7"
          fill="rgba(201,216,182,0.06)"
          transform="rotate(-45 90 80)"
        />
        <path
          d="M44 130 C34 114 40 96 54 92"
          stroke="rgba(201,216,182,0.09)"
          strokeWidth="1"
          fill="none"
        />
      </svg>
      <svg
        className="absolute bottom-0 right-0 pointer-events-none select-none"
        width="160"
        height="160"
        viewBox="0 0 160 160"
        fill="none"
      >
        <path
          d="M140 150 C120 120 90 90 60 70"
          stroke="rgba(201,216,182,0.12)"
          strokeWidth="1.2"
          fill="none"
        />
        <ellipse
          cx="100"
          cy="108"
          rx="16"
          ry="9"
          fill="rgba(201,216,182,0.06)"
          transform="rotate(30 100 108)"
        />
        <ellipse
          cx="70"
          cy="80"
          rx="13"
          ry="7"
          fill="rgba(201,216,182,0.06)"
          transform="rotate(45 70 80)"
        />
        <path
          d="M116 130 C126 114 120 96 106 92"
          stroke="rgba(201,216,182,0.09)"
          strokeWidth="1"
          fill="none"
        />
      </svg>

      {/* ── SVG: Mandala ring — center faint ── */}
      <svg
        className="absolute left-1/2 top-1/2 pointer-events-none select-none"
        style={{ transform: "translate(-50%,-50%)" }}
        width="500"
        height="500"
        viewBox="0 0 500 500"
        fill="none"
      >
        <circle
          cx="250"
          cy="250"
          r="220"
          stroke="rgba(201,216,182,0.035)"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="250"
          r="190"
          stroke="rgba(201,216,182,0.025)"
          strokeWidth="0.8"
          strokeDasharray="4 10"
        />
        <circle
          cx="250"
          cy="250"
          r="158"
          stroke="rgba(201,216,182,0.02)"
          strokeWidth="0.6"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 250 + 158 * Math.cos(rad);
          const y1 = 250 + 158 * Math.sin(rad);
          const x2 = 250 + 190 * Math.cos(rad);
          const y2 = 250 + 190 * Math.sin(rad);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(201,216,182,0.04)"
              strokeWidth="0.8"
            />
          );
        })}
      </svg>

      {/* Top shimmer line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1 }}
        className="origin-left w-full h-px mb-16 relative z-10"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(201,216,182,0.35), transparent)",
        }}
      />

      {/* Main grid */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 relative z-10"
      >
        {/* Brand */}
        <motion.div variants={item}>
          <div className="flex items-center gap-3 mb-5">
            <Image
              src="/logo1.png"
              alt="Aumveda Logo"
              width={46}
              height={46}
              className="object-contain"
            />
            <div>
              <h3
                className="text-white leading-none"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "18px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                }}
              >
                AUMVEDA
              </h3>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "10px",
                  letterSpacing: "0.4em",
                  color: "rgba(201,216,182,0.55)",
                  fontStyle: "italic",
                }}
              >
                WELLNESS LLP
              </p>
            </div>
          </div>

          <div
            className="mb-5 w-8 h-px"
            style={{ background: "rgba(201,216,182,0.25)" }}
          />

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.85,
              fontStyle: "italic",
            }}
          >
            Root yourself in nature. Rise in wellness. Aumveda blends modern
            living with timeless Ayurveda.
          </p>

          <p
            className="mt-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "12px",
              color: "rgba(201,216,182,0.28)",
              letterSpacing: "0.06em",
            }}
          >
            आयुर्वेद ✦ प्रकृति ✦ स्वास्थ्य
          </p>
        </motion.div>

        {/* Navigate */}
        <motion.div variants={item}>
          <h4
            className="mb-6"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "10px",
              letterSpacing: "0.3em",
              color: "#c9d8b6",
              fontWeight: 500,
            }}
          >
            NAVIGATE
          </h4>
          <ul className="space-y-4">
            {links.map((link, i) => (
              <li key={i}>
                <TransitionLink href={link.href}>
                  <span
                    className="group relative cursor-pointer inline-block"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.75)",
                    }}
                  >
                    {link.name}
                    <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-white/40 transition-all duration-300 group-hover:w-full" />
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Support */}
        <motion.div variants={item}>
          <h4
            className="mb-6"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "10px",
              letterSpacing: "0.3em",
              color: "#c9d8b6",
              fontWeight: 500,
            }}
          >
            SUPPORT
          </h4>
          <ul className="space-y-3">
            <li>
              <a
                href="mailto:support@aumvedawellness.com"
                className="group relative inline-block"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,38)",
                  lineHeight: 1.6,
                }}
              >
                support@aumvedawellness.com
                <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-white/35 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "15px",
                color: "rgba(255,255,255,4)",
                fontWeight: 500,
              }}
            >
              Mon – Sat &nbsp;·&nbsp; 9 AM – 6 PM
            </li>
          </ul>

          <div
            className="mt-6 pt-5"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <p
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "10px",
                letterSpacing: "0.22em",
                color: "rgba(201,216,182,38)",
                marginBottom: "6px",
              }}
            >
              PARTNERSHIPS
            </p>
            <a
              href="mailto:partnerships@aumvedawellness.com"
              className="group relative inline-block"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "16px",
                fontWeight: 600,
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.6,
              }}
            >
              partnerships@ aumvedawellness.com
              <span className="absolute left-0 -bottom-0.5 w-0 h-px bg-white/35 transition-all duration-300 group-hover:w-full" />
            </a>
          </div>
        </motion.div>

        {/* Follow */}
        <motion.div variants={item}>
          <h4
            className="mb-6"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "10px",
              letterSpacing: "0.3em",
              color: "#c9d8b6",
              fontWeight: 500,
            }}
          >
            FOLLOW US
          </h4>
          <div className="flex gap-3 flex-wrap">
            {socials.map((social, i) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center transition-all duration-300"
                  style={{
                    width: "40px",
                    height: "40px",
                    border: "1px solid rgba(201,216,182,0.18)",
                    borderRadius: "50%",
                    color: "rgba(255,255,255,0.5)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(201,216,182,65)";
                    e.currentTarget.style.color = "#c9d8b6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(201,216,182,0.18)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                  }}
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 mt-16 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "16px",
            fontStyle: "italic",
            color: "rgba(255,255,255,38)",
            letterSpacing: "0.04em",
          }}
        >
          © {new Date().getFullYear()} Aumveda Wellness LLP. All rights
          reserved.
        </p>
        <div className="flex items-center gap-3">
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "8px",
              letterSpacing: "0.3em",
              color: "rgba(201,216,182,0.25)",
            }}
          >
            CRAFTED WITH
          </span>
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ color: "rgba(201,216,182,0.38)", fontSize: "10px" }}
          >
            ✦
          </motion.span>
          <span
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "8px",
              letterSpacing: "0.3em",
              color: "rgba(201,216,182,0.25)",
            }}
          >
            NATURE
          </span>
        </div>
      </motion.div>
    </footer>
  );
}
