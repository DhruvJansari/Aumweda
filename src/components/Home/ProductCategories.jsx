export default function ProductCategories() {
  const categories = [
    {
      name: "Organic Food",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Natural Skincare",
      image:
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Herbal Supplements",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Ayurvedic Medicines",
      image:
        "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Organic Clothing",
      image:
        "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop",
    },
    {
      name: "Eco-Friendly Living",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  return (
    <section className="w-full py-20 px-6 bg-[#eef3ef]">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <h2 className="text-2xl md:text-3xl tracking-[0.1em] font-semibold text-[#2f4f3f]">
          OUR PRODUCT CATEGORIES
        </h2>

        <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-4"></div>

        <p className="mt-4 text-sm text-[#2f4f3f]/80 leading-relaxed">
          Discover our curated collection of organic, Ayurvedic, and
          eco-friendly wellness products designed to support a healthier
          lifestyle.
        </p>
      </div>

      {/* Category Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="relative group overflow-hidden cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-[260px] object-cover transition duration-700 group-hover:scale-110"
            />

            {/* herbal overlay */}
            <div className="absolute inset-0 bg-[#2f4f3f]/35 flex items-center justify-center transition group-hover:bg-[#2f4f3f]/45">
              <h3 className="text-white text-md tracking-[0.1em] font-semibold">
                {cat.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
