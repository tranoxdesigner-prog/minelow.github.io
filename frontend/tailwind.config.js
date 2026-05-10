/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#050505",
          900: "#0a0a0b",
          800: "#121214",
          700: "#18181b",
        },
        neon: {
          fuchsia: "#d946ef",
          purple: "#8b5cf6",
          pink: "#ec4899",
          green: "#22c55e",
        },
      },
      boxShadow: {
        neon: "0 0 30px rgba(217, 70, 239, 0.45)",
        "neon-sm": "0 0 14px rgba(217, 70, 239, 0.35)",
        "neon-green": "0 0 24px rgba(34, 197, 94, 0.35)",
      },
      backgroundImage: {
        "grid-fuchsia":
          "linear-gradient(rgba(217,70,239,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(217,70,239,0.07) 1px, transparent 1px)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "spin-slow": "spin 18s linear infinite",
        "gradient-x": "gradientX 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 20px rgba(217,70,239,0.35)" },
          "50%": { boxShadow: "0 0 40px rgba(217,70,239,0.65)" },
        },
        gradientX: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
