import AboutHero from "@/components/About/AboutHero";
import ContactSection from "@/components/About/ContactSection";
import FoundingValues from "@/components/About/FoundingValues";
import MissionVision from "@/components/About/MissionVision";
import OurStory from "@/components/About/OurStory";
import WhatWeStandFor from "@/components/About/WhatWeStandFor";

export const metadata = {
  title: "About Aumveda Wellness LLP | Ayurvedic Wellness Brand",
  description:
    "Learn about Aumveda Wellness LLP, our journey to promote authentic Ayurveda, organic wellness products, natural healing, and holistic health for modern lifestyles.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <WhatWeStandFor />
      <FoundingValues />
      <ContactSection />
    </>
  );
}
