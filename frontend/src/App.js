import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Modalidades from "./components/Modalidades";
import Guias from "./components/Guias";
import Comunidad from "./components/Comunidad";
import Faq from "./components/Faq";
import Tienda from "./components/Tienda";
import Footer from "./components/Footer";
import BackgroundFX from "./components/BackgroundFX";
import "./App.css";

export default function App() {
  return (
    <div className="relative min-h-screen bg-ink-950 text-white overflow-hidden">
      <BackgroundFX />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Modalidades />
        <Guias />
        <Comunidad />
        <Faq />
        <Tienda />
      </main>
      <Footer />
    </div>
  );
}
