import CTASection from "@/components/CTASection";
import FAQPreview from "@/components/Home/FAQPreview";
import Hero from "@/components/Home/Hero";
import ProductCategories from "@/components/Home/ProductCategories";
import Testimonials from "@/components/Home/Testimonials";
import WellnessGuidance from "@/components/Home/WellnessGuidance";
import WellnessStrip from "@/components/Home/WellnessStrip";
import WhyChoose from "@/components/Home/WhyChoose";

export const metadata = {
  title: "Organic Ayurvedic Wellness Products",
  description:
    "Explore authentic Ayurvedic products, organic wellness solutions, and holistic living with Aumveda Wellness LLP.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <WellnessStrip />
      <WhyChoose />
      <ProductCategories />
      <WellnessGuidance />
      <Testimonials />
      <FAQPreview />
      <CTASection />
    </>
  );
}
