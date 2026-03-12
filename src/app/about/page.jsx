import AboutHero from "@/components/About/AboutHero";
import ContactSection from "@/components/About/ContactSection";
import FoundingValues from "@/components/About/FoundingValues";
import MissionVision from "@/components/About/MissionVision";
import OurStory from "@/components/About/OurStory";
import WhatWeStandFor from "@/components/About/WhatWeStandFor";

export const metadata = {
  title: "About Aumveda Wellness",
  description:
    "Learn about Aumveda Wellness LLP, our mission to bring authentic Ayurveda, organic wellness products, and holistic living to modern lifestyles.",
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
