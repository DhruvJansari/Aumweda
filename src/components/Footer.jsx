export default function Footer() {
  return (
    <footer className="w-full bg-[#2f4f3f] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h3 className="text-lg tracking-[0.1em] font-semibold mb-4">
            AUMVEDA WELLNESS
          </h3>

          <p className="text-sm text-white/80 leading-relaxed">
            Root yourself in nature. Rise in wellness. Aumveda Wellness connects
            modern lifestyles with the timeless wisdom of Ayurveda, organic
            living, and holistic health.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm uppercase tracking-[0.1em] mb-4">
            Quick Links
          </h4>

          <ul className="space-y-2 text-sm text-white/80">
            <li>Home</li>
            <li>About</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h4 className="text-sm uppercase tracking-[0.1em] mb-4">
            Customer Support
          </h4>

          <ul className="space-y-2 text-sm text-white/80">
            <li>support@aumvedawellness.com</li>
            <li>Monday – Saturday</li>
            <li>9:00 AM – 6:00 PM IST</li>
          </ul>

          <div className="mt-6">
            <h4 className="text-sm uppercase tracking-[0.1em] mb-2">
              Business Enquiries
            </h4>

            <p className="text-sm text-white/80">
              partnerships@aumvedawellness.com
            </p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-sm uppercase tracking-[0.1em] mb-4">Follow Us</h4>

          <ul className="space-y-2 text-sm text-white/80">
            <li>Instagram</li>
            <li>Facebook</li>
            <li>YouTube</li>
            <li>LinkedIn</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-xs text-white/70">
        © {new Date().getFullYear()} Aumveda Wellness LLP. All rights reserved.
      </div>
    </footer>
  );
}
