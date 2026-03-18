"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function TransitionLink({ href, children, className }) {
  const router = useRouter();
  const pathname = usePathname();
  const isNavigating = useRef(false);

  const handleClick = (e) => {
    e.preventDefault();

    if (pathname === href) return;

    const overlay = document.getElementById("page-transition");

    if (!overlay) {
      router.push(href);
      return;
    }

    isNavigating.current = true;

    // OPEN overlay
    overlay.style.opacity = "1";
    overlay.style.backdropFilter = "blur(20px)";

    // Navigate (no closing here ❌)
    router.push(href);
  };

  // CLOSE overlay ONLY when route actually changes ✅
  useEffect(() => {
    if (!isNavigating.current) return;

    const overlay = document.getElementById("page-transition");
    if (!overlay) return;

    const timeout = setTimeout(() => {
      overlay.style.opacity = "0";
      overlay.style.backdropFilter = "blur(0px)";
      isNavigating.current = false;
    }, 900);

    return () => clearTimeout(timeout);
  }, [pathname]);

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
