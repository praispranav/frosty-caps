import React from "react";
import { motion } from "framer-motion";
import { COLORS } from "../constants/theme";

const Contact = () => {
  return (
    <section className="py-24 relative overflow-hidden" style={{ backgroundColor: COLORS.primary }}>
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let’s Connect
          </h2>
          <p className="text-white/80 max-w-md mb-8">
            Have questions about our products or upcoming launches? Reach out to
            us directly on WhatsApp.
          </p>

          <a
            href="https://wa.me/7644015588"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition"
            style={{ backgroundColor: COLORS.white, color: COLORS.primary }}
          >
               <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-[#25D366]"
        >
          <path d="M16 2.4C8.5 2.4 2.4 8.5 2.4 16c0 2.8.8 5.4 2.3 7.6L2 30l6.6-2.5c2.1 1.2 4.6 1.9 7.4 1.9 7.5 0 13.6-6.1 13.6-13.6S23.5 2.4 16 2.4zm0 24.6c-2.4 0-4.7-.7-6.6-2l-.5-.3-3.9 1.5 1.5-3.8-.3-.5c-1.3-2-2-4.3-2-6.7C4.2 9.6 9.6 4.2 16 4.2S27.8 9.6 27.8 16 22.4 27 16 27zm6.3-7.5c-.3-.1-1.9-.9-2.2-1-.3-.1-.6-.1-.8.1-.2.3-.9 1-.1.2-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.1-.3.2-.5.1-.2 0-.3 0-.5-.1-.1-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.5.1-.8.3-.3.3-1.1 1.1-1.1 2.7 0 1.6 1.1 3.1 1.3 3.3.2.2 2.2 3.4 5.4 4.8.8.3 1.4.5 1.9.6.8.2 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.2-.6-.3z"/>
        </svg> Connect on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-10 text-white"
        >
          <h3 className="text-2xl font-semibold mb-4">We’d Love to Hear From You</h3>
          <p className="text-white/80 mb-6">
            Customers, partners, and wellness enthusiasts are always welcome.
          </p>

          {[
            ["Support", "24/7"],
            ["Response Time", "< 2 Hours"],
            ["Availability", "Worldwide"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between text-sm mb-2">
              <span className="opacity-80">{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
