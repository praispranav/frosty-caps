import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import InfoBar from "./components/InfoBar";
import Categories from "./components/Categories";
import CookingSection from "./components/CookingSection";
import Contact from "./components/Contact";
import { COLORS } from "./constants/theme";

export default function App() {
  return (
    <div className="min-h-screen text-white overflow-hidden" style={{ backgroundColor: COLORS.primary }}>
      <Header />
      <Hero />
      <InfoBar />
      <Categories />
      <CookingSection />
      <Contact />
    </div>
  );
}
