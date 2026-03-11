"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FaLeaf } from "react-icons/fa";

export default function ScrollToTop() {
  const [showButton, setShowButton] = useState(false);
  const pathname = usePathname();

  // scroll reset on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // show button on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {showButton && (
        <button
          onClick={scrollTop}
          className="fixed bottom-20 right-6 z-50 flex items-center justify-center w-8 h-8 rounded-full bg-[#6B8E4E] text-white shadow-lg hover:bg-[#5c7a41] transition-all duration-300 hover:scale-110"
        >
          <FaLeaf size={15} />
        </button>
      )}
    </>
  );
}
