export default function AboutHero() {
  return (
    <section className="w-full py-15 px-6 bg-[#f6f8f6] overflow-hidden border-t-1 border-gray-300">
      <div className="max-w-7xl mx-auto relative">
        {/* Decorative background text */}
        <span className="absolute top-0 left-0 text-[90px] md:text-[120px] font-semibold text-[#2f4f3f]/5 tracking-widest select-none">
          AUMVEDA
        </span>

        <div className="grid md:grid-cols-2 gap-16 items-center relative">
          {/* Left content */}
          <div className="z-10">
            <p className="text-xs tracking-[0.35em] uppercase text-[#2f4f3f]/70 mb-6">
              About Us
            </p>

            <h1 className="text-4xl md:text-6xl font-light text-[#2f4f3f] leading-tight tracking-[0.1em]">
              Rooted in Ancient
              <br />
              Ayurvedic Wisdom
            </h1>

            <div className="w-16 h-[1px] bg-[#2f4f3f]/40 my-8"></div>

            <p className="text-sm md:text-base text-[#2f4f3f]/80 leading-relaxed max-w-lg">
              Aumveda Wellness was created to reconnect modern lifestyles with
              the healing power of nature. By combining Ayurvedic tradition,
              organic living, and sustainable practices, we bring holistic
              wellness into everyday life.
            </p>
          </div>

          {/* Right visual */}
          <div className="relative">
            <img
              src="https://i.pinimg.com/736x/84/87/6d/84876d63f399e69116a5c45067aabfa5.jpg"
              alt="Ayurvedic herbal oils"
              className="w-full h-[420px] object-cover rounded-sm"
            />

            {/* decorative element */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 border border-[#2f4f3f]/20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
