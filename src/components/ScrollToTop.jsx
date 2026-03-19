"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Image from "next/image";

export default function ScrollTracker() {
  const trackerRef = useRef(null);
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  // detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // reset scroll on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // scroll tracking
  useEffect(() => {
    if (!trackerRef.current) return;

    const updatePosition = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress = scrollTop / docHeight;

      setAtBottom(progress > 0.95);

      const topOffset = 100;
      const maxY = window.innerHeight - 120;
      const y = topOffset + progress * (maxY - topOffset);

      gsap.to(trackerRef.current, {
        y,
        scale: 1 + progress * 0.1,
        duration: 0.25,
        ease: "power2.out",
      });
    };

    window.addEventListener("scroll", updatePosition);
    updatePosition();

    return () => window.removeEventListener("scroll", updatePosition);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop */}
      {!isMobile && (
        <div
          ref={trackerRef}
          onClick={scrollTop}
          className="fixed right-5 top-0 z-50 cursor-pointer group"
        >
          <div
            className={`relative flex items-center justify-center rounded-full border border-white/20 shadow-xl backdrop-blur-md transition-all duration-300
            ${
              atBottom
                ? "bg-[#e9d7a7] scale-110"
                : "bg-[#2f4f3f] hover:scale-110"
            }`}
            style={{ width: "40px", height: "40px" }}
          >
            {/* 🔥 CONDITIONAL RENDER */}
            {atBottom ? (
              <span className="text-[10px] font-semibold text-[#2f4f3f] text-center px-2 leading-tight">
                TOP
              </span>
            ) : (
              <Image
                src="/logo1.png"
                alt="scroll logo"
                width={30}
                height={30}
                className="object-contain rounded-full"
              />
            )}

            {/* glow */}
            <div className="absolute inset-0 rounded-full bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition"></div>
          </div>
        </div>
      )}

      {/* Mobile */}
      {isMobile && (
        <button
          onClick={scrollTop}
          className="fixed bottom-20 right-6 z-50 w-12 h-12 rounded-full bg-[#2f4f3f] flex items-center justify-center shadow-lg"
        >
          <Image src="/logo1.png" alt="logo" width={24} height={24} />
        </button>
      )}
    </>
  );
}
