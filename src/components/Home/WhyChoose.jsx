import { FaLeaf } from "react-icons/fa";
import { GiMeditation } from "react-icons/gi";
import { FaGlobeAsia } from "react-icons/fa";
import { FaBoxOpen } from "react-icons/fa";

export default function WhyChoose() {
  const features = [
    {
      title: "100% Natural & Certified Organic",
      desc: "Every product meets strict standards for purity, sustainability, and effectiveness.",
      icon: FaLeaf,
    },
    {
      title: "Powered by Ayurveda",
      desc: "Time-honoured Ayurvedic knowledge combined with modern wellness practices.",
      icon: GiMeditation,
    },
    {
      title: "Eco-Conscious Living",
      desc: "From organic clothing to eco-friendly essentials, we support sustainable lifestyles.",
      icon: FaGlobeAsia,
    },
    {
      title: "Delivery Across India",
      desc: "Your wellness journey is just a click away with reliable nationwide delivery.",
      icon: FaBoxOpen,
    },
  ];

  return (
    <section className="w-full py-15 px-6 bg-[#f6f8f6]">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]">
          WHY CHOOSE AUMVEDA
        </h2>

        <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-4"></div>

        <p className="mt-4 text-sm text-[#2f4f3f]/80 leading-relaxed">
          Every product we offer is thoughtfully selected to support your
          journey toward health, balance, and sustainable living.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="text-center p-7 border border-[#2f4f3f]/15 hover:border-[#2f4f3f]/40 transition duration-300 hover:-translate-y-1 bg-white"
            >
              <div className="flex justify-center mb-4">
                <Icon className="text-3xl text-[#2f4f3f]" />
              </div>

              <h3 className="text-sm font-semibold tracking-wide mb-3 text-[#2f4f3f]">
                {item.title}
              </h3>

              <p className="text-xs text-[#2f4f3f]/70 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
