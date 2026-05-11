import React from "react";
import { motion } from "framer-motion";
import { MessagesSquare, ArrowRight, Users, Gamepad2, Headset, Server } from "lucide-react";

const DISCORD_URL = "https://discord.gg/QmxVDpBa4e";

export default function Comunidad() {
  return (
    <section
      id="comunidad"
      className="relative py-24 md:py-32"
      data-testid="comunidad-section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-fuchsia-200">
            · Comunidad ·
          </div>
          <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1]">
            Más que un servidor, una{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent italic">
              familia
            </span>
          </h2>
          <p className="mt-6 text-zinc-300 text-lg leading-relaxed">
            Un staff cercano, eventos constantes, torneos y una comunidad hispana que crece cada día. Únete al Discord para enterarte de todo.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 px-7 py-4 text-base font-bold text-white shadow-neon transition-transform hover:scale-[1.03]"
              data-testid="comunidad-discord-cta"
            >
              <MessagesSquare size={18} />
              Únete ahora
              <ArrowRight size={16} className="opacity-70 group-hover:translate-x-1 transition" />
            </a>
            <span className="font-mono text-sm text-zinc-400">
              minelow.us:19132
            </span>
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Users,
              k: "Comunidad activa",
              v: "Jugadores en Discord",
              color: "from-fuchsia-500 to-pink-500",
            },
            {
              icon: Gamepad2,
              k: "PvZ + más",
              v: "Modalidades exclusivas",
              color: "from-violet-500 to-fuchsia-500",
            },
            {
              icon: Headset,
              k: "24/7",
              v: "Staff y soporte",
              color: "from-pink-500 to-rose-500",
            },
            {
              icon: Server,
              k: "Bedrock",
              v: "Servidor optimizado",
              color: "from-violet-500 to-indigo-500",
            },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.k}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 hover:border-fuchsia-500/40 transition p-6"
                data-testid={`comunidad-stat-${i}`}
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-fuchsia-500/10 blur-2xl" />
                <div
                  className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-neon-sm`}
                >
                  <Icon size={20} className="text-white" />
                </div>
                <div className="mt-5 font-display text-2xl font-extrabold text-white">
                  {f.k}
                </div>
                <div className="text-sm text-zinc-400 mt-1">{f.v}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
