import Link from "next/link";

export default function Navbar() {
  const Navlinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <header className="w-full font-sans bg-[#eef3ef] sticky top-0 z-1000">
      {/* Top Tagline */}
      <div className="text-center text-[10px] tracking-[0.25em] py-1 border-b border-[#dfe7e2] text-[#2f4f3f]">
        ROOTED IN NATURE • RISING IN WELLNESS
      </div>

      <nav className="py-3">
        {/* Logo */}
        <div className="text-center">
          <h1 className="text-base md:text-xl font-semibold tracking-[0.1em] text-[#2f4f3f]">
            AUMVEDA WELLNESS LLP
          </h1>

          <div className="w-16 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-2"></div>
        </div>

        {/* Nav Links */}
        <ul className="flex justify-center gap-8 mt-2 text-xs tracking-[0.25em] uppercase text-[#2f4f3f]">
          {Navlinks.map((link, index) => (
            <li key={index}>
              <Link href={link.path} className="hover:text-black transition">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
