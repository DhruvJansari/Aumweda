export default function MissionVision() {
  return (
    <section className="w-full relative">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1596755389378-c31d21fd1273?q=80&w=1600&auto=format&fit=crop')",
        }}
      ></div>

      {/* dark overlay */}
      <div className="absolute inset-0 bg-[#1e1a17]/70"></div>

      <div className="relative max-w-6xl mx-auto py-28 px-6 text-white">
        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.35em] uppercase text-white/70 mb-4">
            Our Purpose
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.08em]">
            Mission & Vision
          </h2>

          <div className="w-20 h-[1px] bg-white/40 mx-auto mt-6"></div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Mission */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-10">
            <span className="text-xs tracking-[0.35em] uppercase text-white/70">
              Our Mission
            </span>

            <h3 className="text-xl font-semibold mt-4 mb-4">
              Making Ayurveda Accessible
            </h3>

            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              To make authentic Ayurveda, herbal health, and organic living
              accessible to every household in India through a trusted platform
              that prioritises quality, sustainability, and holistic wellness.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-10">
            <span className="text-xs tracking-[0.35em] uppercase text-white/70">
              Our Vision
            </span>

            <h3 className="text-xl font-semibold mt-4 mb-4">
              India’s Trusted Wellness Marketplace
            </h3>

            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              To become India’s most trusted wellness marketplace where
              traditional medicine and organic living inspire healthier,
              happier, and more sustainable lifestyles for generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
