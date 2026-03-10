import AboutHero from "@/components/About/AboutHero";
import ContactSection from "@/components/About/ContactSection";
import FoundingValues from "@/components/About/FoundingValues";
import MissionVision from "@/components/About/MissionVision";
import OurStory from "@/components/About/OurStory";
import WhatWeStandFor from "@/components/About/WhatWeStandFor";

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
