import React from "react";
import { COLORS } from "../constants/theme";

const Header = () => {
  return (
    <header className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">
      <div className="text-2xl font-bold tracking-wide">MyShroom</div>

      <nav className="hidden md:flex gap-8 text-sm opacity-90">
        {["Flavors", "Benefits", "About", "Contact"].map((item) => (
          <a key={item} href="#" className="hover:opacity-100">
            {item}
          </a>
        ))}
      </nav>

      <button
        className="px-4 py-2 rounded-full text-sm font-semibold"
        style={{ backgroundColor: COLORS.white, color: COLORS.primary }}
      >
        My Cart
      </button>
    </header>
  );
};

export default Header;
