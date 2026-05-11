import React, { useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, MessagesSquare, BookOpen, Copy, Check, ExternalLink } from "lucide-react";

const DISCORD_URL = "https://discord.gg/QmxVDpBa4e";
const IP = "minelow.us";
const PORT = "19132";

const CONNECT_STEPS = [
  "Abre Minecraft (Java o Bedrock) en tu dispositivo.",
  "Java: ve a 'Multijugador' → 'Añadir servidor'. Bedrock: 'Jugar' → 'Servidores' → 'Añadir servidor'.",
  "Nombre: MineLow · Dirección: minelow.us · Puerto (solo Bedrock): 19132.",
  "Guarda y entra. ¡Listo para jugar en ambas ediciones!",
];

const DISCORD_STEPS = [
  "Crea una cuenta de Discord o inicia sesión si ya tienes una.",
  "Haz clic en el botón 'Unirse al Discord' de la web.",
  "Acepta la invitación y verifícate en el canal correspondiente.",
  "Lee las reglas y elige tus roles de modalidad.",
];

export default function Guias() {
  return (
    <section
      id="guias"
      className="relative py-24 md:py-32"
      data-testid="guias-section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-fuchsia-200">
            · Guías ·
          </div>
          <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            Cómo unirte en{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent italic">
              minutos
            </span>
          </h2>
          <p className="mt-5 text-zinc-400 text-lg">
            Sigue estas guías sencillas y empieza a jugar con la comunidad.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          {/* Connect card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 p-8 md:p-10"
            data-testid="guide-connect-card"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.12),transparent_55%)]" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-violet-700 flex items-center justify-center shadow-neon-sm">
                  <BookOpen size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.25em] text-fuchsia-300">
                    Minecraft Java & Bedrock
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold mt-1">
                    Cómo conectarte al servidor
                  </h3>
                </div>
              </div>

              <ol className="mt-8 space-y-3">
                {CONNECT_STEPS.map((s, i) => (
                  <Step key={i} index={i + 1}>
                    {s}
                  </Step>
                ))}
              </ol>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <CopyBlock
                  label="IP"
                  icon={<Monitor size={14} />}
                  value={IP}
                  testId="guide-copy-ip"
                />
                <CopyBlock
                  label="Puerto (Bedrock)"
                  icon={<Smartphone size={14} />}
                  value={PORT}
                  testId="guide-copy-port"
                />
              </div>
            </div>
          </motion.div>

          {/* Discord card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 p-8 md:p-10"
            data-testid="guide-discord-card"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.18),transparent_55%)]" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-neon-sm">
                  <MessagesSquare size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.25em] text-violet-300">
                    Comunidad
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold mt-1">
                    Únete al Discord
                  </h3>
                </div>
              </div>

              <ol className="mt-8 space-y-3">
                {DISCORD_STEPS.map((s, i) => (
                  <Step key={i} index={i + 1}>
                    {s}
                  </Step>
                ))}
              </ol>

              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 px-6 py-3 text-sm font-bold text-white transition shadow-neon-sm"
                data-testid="guide-discord-cta"
              >
                Abrir Discord
                <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Step({ index, children }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex gap-4"
    >
      <span className="shrink-0 w-7 h-7 rounded-full bg-fuchsia-600/20 border border-fuchsia-500/40 text-fuchsia-200 font-display font-bold text-sm flex items-center justify-center">
        {index}
      </span>
      <p className="text-zinc-300 leading-relaxed pt-0.5">{children}</p>
    </motion.li>
  );
}

function CopyBlock({ label, icon, value, testId }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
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
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={onCopy}
      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-fuchsia-500/40 px-4 py-3 transition text-left"
      data-testid={testId}
    >
      <div>
        <div className="text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
          {icon} {label}
        </div>
        <div className="font-mono font-bold text-white mt-0.5">{value}</div>
      </div>
      <span className="inline-flex items-center gap-1.5 text-xs text-fuchsia-300 font-semibold">
        {copied ? <Check size={14} /> : <Copy size={14} />}
        {copied ? "Copiado" : "Copiar"}
      </span>
    </button>
  );
}
