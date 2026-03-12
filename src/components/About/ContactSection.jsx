"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "General Enquiry",
    message: "",
  });

  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  /* animation variants */

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  /* toast */

  const showToast = (type, message) => {
    setToast({ type, message });

    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  /* input change */

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* validation */

  const validateForm = () => {
    if (!form.name.trim()) {
      showToast("error", "Please enter your name");
      return false;
    }

    if (!form.email.trim()) {
      showToast("error", "Please enter your email");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(form.email)) {
      showToast("error", "Please enter a valid email");
      return false;
    }

    if (!form.message.trim()) {
      showToast("error", "Please enter a message");
      return false;
    }

    return true;
  };

  /* submit */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        showToast(
          "success",
          "Your message has been sent successfully. We'll contact you soon.",
        );

        setForm({
          name: "",
          email: "",
          phone: "",
          type: "General Enquiry",
          message: "",
        });
      } else {
        showToast("error", "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.l;
      showToast("error", "Unable to send message.");
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="w-full py-24 px-6 bg-[#f6f8f6] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Title */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-[#2f4f3f]/60">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-[0.1em] text-[#2f4f3f] mt-3">
            We're Here For Your Wellness
          </h2>

          <div className="w-20 h-[1px] bg-[#2f4f3f]/30 mx-auto mt-6"></div>

          <p className="mt-6 text-sm text-[#2f4f3f]/80 leading-relaxed">
            Have a question or need guidance choosing the right wellness
            products? Our team is here to help.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Info */}

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="space-y-10"
          >
            <motion.div variants={item}>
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
            </motion.div>

            <motion.div variants={item}>
              <h4 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-2">
                Business Enquiries
              </h4>

              <p className="text-sm text-[#2f4f3f]/80">
                partnerships@aumvedawellness.com
              </p>
            </motion.div>

            <motion.div variants={item}>
              <h4 className="text-sm uppercase tracking-[0.25em] text-[#2f4f3f] mb-2">
                Follow Us
              </h4>

              <div className="flex gap-4 text-sm text-[#2f4f3f]/80">
                <motion.span whileHover={{ y: -3 }} className="cursor-pointer">
                  Instagram
                </motion.span>

                <motion.span whileHover={{ y: -3 }} className="cursor-pointer">
                  Facebook
                </motion.span>

                <motion.span whileHover={{ y: -3 }} className="cursor-pointer">
                  YouTube
                </motion.span>

                <motion.span whileHover={{ y: -3 }} className="cursor-pointer">
                  LinkedIn
                </motion.span>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}

          <motion.form
            onSubmit={handleSubmit}
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="space-y-6"
          >
            <motion.div variants={item} className="grid md:grid-cols-2 gap-6">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Name"
                className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-[#2f4f3f] transition"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Email Address"
                className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-[#2f4f3f] transition"
              />
            </motion.div>

            <motion.input
              variants={item}
              name="phone"
              value={form.phone}
              onChange={handleChange}
              type="text"
              placeholder="Phone Number"
              className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-[#2f4f3f] transition"
            />

            <motion.select
              variants={item}
              name="type"
              value={form.type}
              onChange={handleChange}
              className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-[#2f4f3f]"
            >
              <option>General Enquiry</option>
              <option>Product Consultation</option>
              <option>Order Support</option>
              <option>Business Partnership</option>
              <option>Other</option>
            </motion.select>

            <motion.textarea
              variants={item}
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="5"
              placeholder="Your Message"
              className="border border-[#2f4f3f]/20 px-4 py-3 text-sm w-full focus:outline-none focus:border-[#2f4f3f]"
            />

            <motion.button
              variants={item}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="px-8 py-3 border border-[#2f4f3f] text-sm tracking-[0.1em] uppercase text-[#2f4f3f] hover:bg-[#2f4f3f] hover:text-white transition disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* Toast */}

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ duration: 0.35 }}
            className={`fixed bottom-6 right-6 px-6 py-4 text-sm shadow-xl border backdrop-blur-md
            ${
              toast.type === "success"
                ? "bg-[#2f4f3f] text-white border-[#2f4f3f]"
                : "bg-red-500 text-white border-red-500"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
