import React from "react";
import { COLORS } from "../constants/theme";

const InfoBar = () => {
  const items = [
    { title: "Ingredients", value: "100% Organic" },
    { title: "Form", value: "Capsule / Powder" },
    { title: "Flavors", value: "3 Variants" },
    { title: "Delivery", value: "Free Shipping" },
  ];

  return (
    <div className="py-8 pt-16" style={{ backgroundColor: COLORS.white }}>
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
        {items.map((item) => (
          <div key={item.title}>
            <p className="opacity-80 text-sm" style={{ color: COLORS.darkText }}>
              {item.title}
            </p>
            <p className="font-semibold" style={{ color: COLORS.darkText }}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoBar;
