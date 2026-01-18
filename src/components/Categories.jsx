import React from "react";
import { motion } from "framer-motion";
import MUSHROOM from "../assets/mushroom.png";
import { COLORS } from "../constants/theme";

const Categories = () => {
  return (
    <section className="bg-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: COLORS.darkText }}>
          Our Product Categories
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          We are starting with one powerful formulation and expanding soon into
          carefully crafted mushroom-based wellness categories.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-10">
        {/* Available */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative bg-white rounded-2xl shadow-lg p-8"
        >
          <span className="absolute top-4 right-4 bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-semibold">
            Available
          </span>

          <img src={MUSHROOM} alt="Immunity Blend" className="w-40 mx-auto mb-6 drop-shadow-xl" />

          <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.darkText }}>
            Immunity Blend
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Strengthen immunity, improve energy, and support wellness naturally.
          </p>

          <button
            className="px-5 py-2 rounded-full text-sm font-semibold hover:scale-105 transition"
            style={{ backgroundColor: COLORS.primary, color: COLORS.white }}
          >
            Shop Now →
          </button>
        </motion.div>

        {/* Coming Soon Cards */}
        {["Focus & Brain Health", "Stress Relief & Sleep"].map((title, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
            viewport={{ once: true }}
            className="relative bg-white rounded-2xl shadow-lg p-8 opacity-80"
          >
            <span className="absolute top-4 right-4 bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full font-semibold">
              Coming Soon
            </span>

            <div className="w-40 h-40 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 mx-auto mb-6">
              Preview
            </div>

            <h3 className="text-xl font-semibold mb-2" style={{ color: COLORS.darkText }}>
              {title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Premium functional mushroom formulation launching soon.
            </p>

            <button
              disabled
              className="bg-gray-200 text-gray-500 px-5 py-2 rounded-full text-sm font-semibold cursor-not-allowed"
            >
              Launching Soon
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
