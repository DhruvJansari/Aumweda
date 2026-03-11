"use client";

import { useRouter } from "next/navigation";

export default function TransitionLink({ href, children, className }) {
  const router = useRouter();

  const handleClick = (e) => {
    e.preventDefault();

    const overlay = document.getElementById("page-transition");

    if (!overlay) {
      router.push(href);
      return;
    }

    overlay.style.opacity = "1";
    overlay.style.backdropFilter = "blur(20px)";

    setTimeout(() => {
      router.push(href);

      setTimeout(() => {
        overlay.style.opacity = "0";
        overlay.style.backdropFilter = "blur(0px)";
      }, 300);
    }, 500);
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
