import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Server, Gamepad2, Sparkles, ChevronDown } from "lucide-react";

const LOGO =
  "https://customer-assets.emergentagent.com/job_663fc127-e15f-4ebe-8301-9aca4f29ff71/artifacts/8y8ukcvm_image.png";

const IP = "minelow.us";
const BEDROCK_PORT = "19132";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [copiedPort, setCopiedPort] = useState(false);

  const handleCopy = async (value, setter) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = value;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setter(true);
    setTimeout(() => setter(false), 1600);
  };

  return (
    <section
      id="inicio"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Copy */}
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-medium text-fuchsia-200 backdrop-blur"
            >
              <Sparkles size={14} className="text-fuchsia-300" />
              Servidor abierto · Java & Bedrock
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display mt-6 text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95]"
              data-testid="hero-headline"
            >
              El mejor servidor
              <br />
              de Minecraft.
              <br />
              <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                Bienvenido a MineLow.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-lg text-zinc-300 max-w-xl leading-relaxed"
            >
              Adéntrate en nuestro <span className="text-fuchsia-300 font-semibold">BoxPvP con temática Plants vs Zombies</span>. Combate, sobrevive y domina la arena. Compatible con Java y Bedrock.
            </motion.p>

            {/* IP Copy block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={() => handleCopy(IP, setCopied)}
                className="shine glow-border group relative flex items-center gap-3 rounded-2xl bg-zinc-950/80 border border-white/10 px-5 py-4 hover:border-fuchsia-500/50 transition shadow-neon-sm"
                data-testid="copy-ip-button"
              >
                <Server className="text-fuchsia-400" size={20} />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400">
                    IP del servidor
                  </div>
                  <div className="font-mono text-lg font-bold text-white">
                    {IP}
                  </div>
                </div>
                <span className="ml-2 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-fuchsia-600/20 group-hover:bg-fuchsia-600/40 text-fuchsia-200 transition">
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </span>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-3 right-3 text-[10px] font-bold rounded-full bg-green-500 text-black px-2 py-0.5"
                    data-testid="copy-ip-confirmation"
                  >
                    ¡Copiado!
                  </motion.span>
                )}
              </button>

              <button
                onClick={() => handleCopy(BEDROCK_PORT, setCopiedPort)}
                className="shine group relative flex items-center gap-3 rounded-2xl bg-zinc-950/80 border border-white/10 px-5 py-4 hover:border-violet-500/50 transition"
                data-testid="copy-port-button"
              >
                <Gamepad2 className="text-violet-400" size={20} />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-widest text-zinc-400">
                    Puerto Bedrock
                  </div>
                  <div className="font-mono text-lg font-bold text-white">
                    {BEDROCK_PORT}
                  </div>
                </div>
                <span className="ml-2 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-violet-600/20 group-hover:bg-violet-600/40 text-violet-200 transition">
                  {copiedPort ? <Check size={18} /> : <Copy size={18} />}
                </span>
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 grid grid-cols-3 gap-4 max-w-md"
            >
              {[
                { k: "1.16+", v: "Versiones" },
                { k: "PvZ", v: "Temática" },
                { k: "24/7", v: "Activo" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3 backdrop-blur"
                  data-testid={`hero-stat-${s.v.toLowerCase()}`}
                >
                  <div className="font-display text-2xl font-extrabold text-white">
                    {s.k}
                  </div>
                  <div className="text-[11px] uppercase tracking-widest text-zinc-400">
                    {s.v}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Logo with glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] lg:w-[520px] lg:h-[520px]">
              {/* Spinning conic ring */}
              <div className="absolute inset-10 rounded-full conic-ring animate-spin-slow opacity-70" />
              {/* Inner solid disc */}
              <div className="absolute inset-16 rounded-full bg-black/70 backdrop-blur-xl border border-white/10" />
              {/* Logo */}
              <motion.img
                src={LOGO}
                alt="MineLow logo"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_0_40px_rgba(217,70,239,0.55)]"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                data-testid="hero-logo-image"
              />
              {/* Floating particles */}
              {[...Array(8)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-fuchsia-400 shadow-neon-sm"
                  style={{
                    top: `${15 + (i * 9) % 70}%`,
                    left: `${10 + (i * 13) % 80}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 1, 0.2],
                  }}
                  transition={{
                    duration: 3 + (i % 3),
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#modalidades"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden md:flex mt-16 items-center justify-center gap-2 text-xs uppercase tracking-[0.3em] text-zinc-500 hover:text-fuchsia-300 transition"
          data-testid="scroll-cue"
        >
          Descubre el servidor
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ChevronDown size={16} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
