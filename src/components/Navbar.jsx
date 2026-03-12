"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import TransitionLink from "./TransitionLink";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();

  const Navlinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <header className="w-full font-sans bg-[#eef3ef] sticky top-0 z-50 border-b border-[#dfe7e2]">
      {/* Top Tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center text-[10px] tracking-[0.25em] py-1 text-[#2f4f3f]"
      >
        ROOTED IN NATURE • RISING IN WELLNESS
      </motion.div>

      <nav className="py-2">
        {/* Logo */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Image
              src="/logo1.png"
              alt="Aumveda Logo"
              width={42}
              height={42}
              priority
              className="object-contain"
            />
          </motion.div>
          <h1 className="text-base md:text-xl font-semibold tracking-[0.1em] text-[#2f4f3f]">
            AUMVEDA WELLNESS LLP
          </h1>
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-[1px] bg-[#2f4f3f]/30 mx-auto mt-2"
        />
        {/* Nav Links */}
        <ul className="flex justify-center gap-8 mt-4 text-xs tracking-[0.25em] uppercase text-[#2f4f3f]">
          {Navlinks.map((link, index) => {
            const isActive = pathname === link.path;

            return (
              <li key={index}>
                <TransitionLink href={link.path}>
                  <span className="relative group">
                    {link.name}

                    <span
                      className={`absolute left-0 -bottom-1 h-[1px] bg-[#2f4f3f] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </span>
                </TransitionLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
