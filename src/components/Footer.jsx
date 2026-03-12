"use client";

import TransitionLink from "@/components/TransitionLink";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  const socials = [
    { name: "Instagram", href: "#" },
    { name: "Facebook", href: "#" },
    { name: "YouTube", href: "#" },
    { name: "LinkedIn", href: "#" },
  ];

  return (
    <footer className="w-full bg-[#2f4f3f] text-white py-16 px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.5 }}
        className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10"
      >
        {/* Brand */}
        <div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <Image
              src="/logo1.png"
              alt="Aumveda Logo"
              width={40}
              height={40}
              className="object-contain"
            />

            <h3 className="text-lg tracking-[0.1em] font-semibold">
              AUMVEDA WELLNESS
            </h3>
          </motion.div>

          <p className="text-sm text-white/80 leading-relaxed">
            Root yourself in nature. Rise in wellness. Aumveda Wellness connects
            modern lifestyles with the timeless wisdom of Ayurveda, organic
            living, and holistic health.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm uppercase tracking-[0.1em] mb-4">
            Quick Links
          </h4>

          <ul className="space-y-2 text-sm text-white/80">
            {links.map((link, i) => (
              <li key={i}>
                <TransitionLink href={link.href}>
                  <span className="relative inline-block group cursor-pointer">
                    {link.name}

                    <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h4 className="text-sm uppercase tracking-[0.1em] mb-4">
            Customer Support
          </h4>

          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <a
                href="mailto:support@aumvedawellness.com"
                className="relative group inline-block"
              >
                support@aumvedawellness.com
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>

            <li>Monday – Saturday</li>
            <li>9:00 AM – 6:00 PM IST</li>
          </ul>

          <div className="mt-6">
            <h4 className="text-sm uppercase tracking-[0.1em] mb-2">
              Business Enquiries
            </h4>

            <a
              href="mailto:partnerships@aumvedawellness.com"
              className="text-sm text-white/80 relative group inline-block"
            >
              partnerships@aumvedawellness.com
              <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-sm uppercase tracking-[0.1em] mb-4">Follow Us</h4>

          <ul className="space-y-2 text-sm text-white/80">
            {socials.map((social, i) => (
              <li key={i}>
                <a
                  href={social.href}
                  target="_blank"
                  className="relative inline-block group hover:text-white"
                >
                  {social.name}

                  {/* underline animation */}
                  <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      {/* Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        viewport={{ once: true, amount: 0.5 }}
        className="border-t border-white/20 mt-12 pt-6 text-center text-xs text-white/70"
      >
        © {new Date().getFullYear()} Aumveda Wellness LLP. All rights reserved.
      </motion.div>
    </footer>
  );
}
