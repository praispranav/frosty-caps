import React from "react";
import { motion } from "framer-motion";
import PLATE from "../assets/plate.png";
import { COLORS } from "../constants/theme";

const CookingSection = () => {
  return (
    <section className="bg-white py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: COLORS.darkText }}>
            Explore Cooking Styles
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Watch how our mushrooms transform into delicious meals across
            different cooking styles.
          </p>
        </motion.div>

        <div className="relative flex justify-center items-center min-h-[500px]">
          {/* Plate Background */}
          <motion.img
            src={PLATE}
            alt="Food Plate"
            initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
            whileInView={{ opacity: 0.5, scale: 1, rotate: 360 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="w-56 md:w-72 absolute z-0"
          />

          <div className="absolute w-96 h-96 bg-[#0f3cc9]/10 rounded-full blur-3xl z-0" />

          <motion.div
            className="absolute inset-0 grid sm:grid-cols-2 lg:grid-cols-3 gap-10 items-center relative z-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: { delayChildren: 0.8, staggerChildren: 0.3 },
              },
            }}
          >
            {["VIDEO_ID_1", "VIDEO_ID_2", "VIDEO_ID_3"].map((id, i) => (
              <motion.div
                key={id}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -8, boxShadow: "0px 20px 40px rgba(0,0,0,0.1)" }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <iframe
                  className="w-full h-52"
                  src={`https://www.youtube.com/embed/${id}`}
                  title="Cooking Video"
                  frameBorder="0"
                  allowFullScreen
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2" style={{ color: COLORS.darkText }}>
                    Cooking Style {i + 1}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Premium mushroom recipe in a unique cooking style.
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CookingSection;
