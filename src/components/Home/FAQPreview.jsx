"use client";

import { useState } from "react";

export default function FAQPreview() {
  const faqs = [
    {
      q: "Are all products on Aumveda Wellness 100% organic and natural?",
      a: "Yes. Every product on our platform is carefully vetted to ensure it meets strict standards for purity and authenticity. We partner only with certified organic and ethically sourced suppliers.",
    },
    {
      q: "Do you offer certified Ayurvedic medicines?",
      a: "Absolutely. Our Ayurvedic medicines and remedies are sourced from licensed Ayurvedic practitioners and certified manufacturers that comply with applicable regulatory standards in India.",
    },
    {
      q: "Are herbal supplements safe for daily use?",
      a: "Our herbal supplements are made from traditionally used natural ingredients. However, we recommend consulting our wellness advisors or healthcare provider before starting a new supplement regimen.",
    },
    {
      q: "Do you deliver across all of India?",
      a: "Yes. We offer doorstep delivery across India, including major metropolitan cities and smaller towns through our reliable delivery network.",
    },
    {
      q: "How long does delivery take?",
      a: "Standard delivery typically takes between 4–7 business days depending on your location. Expedited shipping options may also be available during checkout.",
    },
    {
      q: "What is the product consultation service?",
      a: "Our product consultation service connects you with trained wellness advisors who help you choose the best Ayurvedic, herbal, or organic products for your specific wellness needs.",
    },
  ];

  const [active, setActive] = useState(null);

  return (
    <section className="w-full py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-4"></div>

          <p className="mt-4 text-sm text-[#2f4f3f]/80">
            Have questions about our products, services, or delivery? Find quick
            answers to the most common questions from our wellness community.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#2f4f3f]/20 pb-4">
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="w-full text-left flex justify-between items-center text-sm md:text-base text-[#2f4f3f]"
              >
                {faq.q}

                <span className="text-xl">{active === index ? "−" : "+"}</span>
              </button>

              {active === index && (
                <p className="text-sm text-[#2f4f3f]/70 mt-3 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Support text */}
        <div className="text-center mt-16">
          <p className="text-sm text-[#2f4f3f]/80">
            Still have questions? Our support team is here to help. Reach out
            and we'll respond within 24 business hours.
          </p>
        </div>
      </div>
    </section>
  );
}
