import CTASection from "@/components/CTASection";
import FAQPreview from "@/components/Home/FAQPreview";
import Hero from "@/components/Home/Hero";
import ProductCategories from "@/components/Home/ProductCategories";
import Testimonials from "@/components/Home/Testimonials";
import WellnessGuidance from "@/components/Home/WellnessGuidance";
import WellnessStrip from "@/components/Home/WellnessStrip";
import WhyChoose from "@/components/Home/WhyChoose";

export const metadata = {
  title: "Ayurvedic & Organic Wellness Products | Aumveda Wellness LLP",
  description:
    "Aumveda Wellness LLP offers authentic Ayurvedic products, organic wellness solutions, herbal remedies, and holistic lifestyle guidance inspired by ancient Ayurvedic wisdom.",
  keywords: [
    "Ayurvedic products",
    "organic wellness",
    "herbal remedies",
    "holistic health",
    "Ayurveda India",
    "natural wellness products",
  ],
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
