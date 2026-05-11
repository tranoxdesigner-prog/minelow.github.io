import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Sparkles, Users, Gamepad2, Swords, MessagesSquare } from "lucide-react";

const LOGO =
  "https://customer-assets.emergentagent.com/job_663fc127-e15f-4ebe-8301-9aca4f29ff71/artifacts/8y8ukcvm_image.png";

const IP = "minelow.us";
const BEDROCK_PORT = "19132";
const DISCORD_URL = "https://discord.gg/QmxVDpBa4e";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const value = `${IP}:${BEDROCK_PORT}`;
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
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="inicio"
      className="relative pt-32 md:pt-40 pb-16 md:pb-24"
      data-testid="hero-section"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] font-medium text-fuchsia-200 backdrop-blur"
        >
          <Sparkles size={12} className="text-fuchsia-300" />
          Servidor Minecraft Java & Bedrock
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative mt-10 w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[420px] md:h-[420px]"
        >
          <div className="absolute inset-10 rounded-full conic-ring animate-spin-slow opacity-60" />
          <div className="absolute inset-16 rounded-full bg-black/60 backdrop-blur-xl border border-white/10" />
          <motion.img
            src={LOGO}
            alt="MineLow logo"
            className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_0_40px_rgba(217,70,239,0.55)]"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            data-testid="hero-logo-image"
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-display mt-8 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95]"
          data-testid="hero-headline"
        >
          La aventura te{" "}
          <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-violet-400 bg-clip-text text-transparent italic">
            espera
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed"
        >
          Una comunidad épica de Minecraft Java y Bedrock. Disfruta de{" "}
          <span className="text-fuchsia-300 font-semibold">BoxPvP con temática Plantas vs Zombies</span>{" "}
          y mucho más en camino.
        </motion.p>

        {/* IP pill + Discord CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-stretch gap-3"
        >
          <div
            className="shine glow-border relative flex items-center gap-4 rounded-full bg-zinc-950/80 border border-fuchsia-500/40 pl-5 pr-2 py-2 shadow-neon-sm"
            data-testid="hero-ip-pill"
          >
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-widest text-zinc-400">
                IP del servidor
              </div>
              <div className="font-mono text-base sm:text-lg font-bold text-white whitespace-nowrap">
                {IP}
                <span className="text-fuchsia-400">:{BEDROCK_PORT}</span>
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="relative inline-flex items-center gap-2 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold px-5 py-2.5 text-sm transition"
              data-testid="copy-ip-button"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "¡Copiado!" : "Copiar IP"}
            </button>
          </div>

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold px-7 py-4 text-base transition shadow-neon-sm hover:scale-[1.03]"
            data-testid="hero-discord-cta"
          >
            <MessagesSquare size={18} />
            Unirse al Discord
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-4xl text-sm"
        >
          <Stat
            icon={<Users size={16} />}
            label="Comunidad activa"
            value="Jugadores conectados diariamente"
          />
          <Stat
            icon={<Gamepad2 size={16} />}
            label="Java & Bedrock"
            value="PC · Xbox · PS · Switch · Móvil"
          />
          <Stat
            icon={<Swords size={16} />}
            label="BoxPvP temática PvZ"
            value="Y más modos próximamente"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur px-5 py-4 text-left">
      <span className="inline-flex w-9 h-9 rounded-xl bg-fuchsia-500/15 border border-fuchsia-500/30 items-center justify-center text-fuchsia-300">
        {icon}
      </span>
      <div>
        <div className="font-semibold text-white">{label}</div>
        <div className="text-xs text-zinc-400">{value}</div>
      </div>
    </div>
  );
}
