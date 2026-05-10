import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Modalidades from "./components/Modalidades";
import Guias from "./components/Guias";
import Comunidad from "./components/Comunidad";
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
        <Modalidades />
        <Guias />
        <Comunidad />
      </main>
      <Footer />
    </div>
  );
}
