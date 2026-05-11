import React from "react";

const WORDS = ["MINELOW", "MINELOW", "MINELOW", "ÚNETE AHORA"];

export default function Marquee() {
  const sequence = Array.from({ length: 8 }).flatMap(() => WORDS);
  return (
    <div
      className="relative py-6 border-y border-white/10 bg-black/40 overflow-hidden"
      data-testid="marquee-strip"
    >
      <div className="marquee-track flex whitespace-nowrap gap-12">
        {[...sequence, ...sequence].map((w, i) => (
          <span
            key={i}
            className={`font-display font-black text-3xl md:text-5xl tracking-tight ${
              w === "ÚNETE AHORA"
                ? "bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent"
                : "text-white/15"
            }`}
          >
            {w} <span className="text-fuchsia-500/40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
