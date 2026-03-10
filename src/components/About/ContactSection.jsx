"use client";

export default function ContactSection() {
  return (
    <section className="w-full py-24 px-6 bg-[#f6f8f6]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#2f4f3f]/60">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] text-[#2f4f3f] mt-3">
            We're Here For Your Wellness
          </h2>

          <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-6"></div>

          <p className="mt-6 text-sm text-[#2f4f3f]/80 leading-relaxed">
            Have a question or need guidance choosing the right wellness
            products? Our team is here to help. Reach out through the form below
            and we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h4 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-2">
                Customer Support
              </h4>

              <p className="text-sm text-[#2f4f3f]/80">
                support@aumvedawellness.com
              </p>

              <p className="text-sm text-[#2f4f3f]/60 mt-1">
                Monday – Saturday
              </p>

              <p className="text-sm text-[#2f4f3f]/60">9:00 AM – 6:00 PM IST</p>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-2">
                Business Enquiries
              </h4>

              <p className="text-sm text-[#2f4f3f]/80">
                partnerships@aumvedawellness.com
              </p>
            </div>

            <div>
              <h4 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-2">
                Follow Us
              </h4>

              <div className="flex gap-4 text-sm text-[#2f4f3f]/80">
                <span>Instagram</span>
                <span>Facebook</span>
                <span>YouTube</span>
                <span>LinkedIn</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Name"
                className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none"
              />
            </div>

            <input
              type="text"
              placeholder="Phone Number"
              className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none"
            />

            <select className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none">
              <option>General Enquiry</option>
              <option>Product Consultation</option>
              <option>Order Support</option>
              <option>Business Partnership</option>
              <option>Other</option>
            </select>

            <textarea
              rows="5"
              placeholder="Your Message"
              className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="px-8 py-3 border border-[#2f4f3f] text-sm tracking-[0.1em] uppercase text-[#2f4f3f] hover:bg-[#2f4f3f] hover:text-white transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
