import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Aumveda Wellness LLP",
  description:
    "Organic, Ayurvedic and holistic wellness products delivered across India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScroll>
          <div
            id="page-transition"
            className="fixed inset-0 bg-[#2f4f3f] backdrop-blur-xl opacity-0 pointer-events-none transition-all duration-500 z-[999]"
          ></div>
          <Navbar />
          {children}
          <ScrollToTop />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
