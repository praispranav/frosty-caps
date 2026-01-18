import React from "react";
import { motion } from "framer-motion";
import MUSHROOM from "../assets/mushroom.png";
import { COLORS } from "../constants/theme";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center min-h-[65vh] relative">
      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          50 Shades of <br /> Organic Mushrooms
        </h1>

        <p className="opacity-80 max-w-md mb-6">
          Free from chemicals, preservatives & artificial boosters. Our premium
          mushroom blend supports immunity, energy, and focus naturally.
        </p>

        <div className="flex items-center gap-4">
          <span className="text-lg opacity-90">Starting from ₹280</span>
          <button
            className="px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition"
            style={{ backgroundColor: COLORS.secondary }}
          >
            Choose Flavor →
          </button>
        </div>
      </motion.div>

      {/* Right Product */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative flex justify-center items-center"
      >
        <img
          src={MUSHROOM}
          alt="Mushroom Product"
          className="w-72 md:w-96 drop-shadow-2xl relative z-10"
        />

        <div className="absolute bottom-0 right-10 w-20 h-28 bg-white/20 rounded-b-3xl backdrop-blur-md" />
      </motion.div>

      {/* Floating Info Card */}
      <div className="hidden md:block absolute right-10 top-[25%] -translate-y-1/2 bg-white/10 backdrop-blur-lg p-4 rounded-xl w-56 space-y-3">
        <p className="font-semibold">Premium Organic Mushroom</p>
        {["Immunity Boost", "Vegan", "No Additives"].map((text) => (
          <div key={text} className="flex items-center justify-between text-sm opacity-90">
            <span>{text}</span>
            <span>✓</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
