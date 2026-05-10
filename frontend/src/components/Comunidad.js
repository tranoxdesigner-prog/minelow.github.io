import React from "react";
import { motion } from "framer-motion";
import { MessagesSquare, Users, Bell, ExternalLink } from "lucide-react";

const DISCORD_BG =
  "https://images.unsplash.com/photo-1776491257987-3fcb80a853bc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxkYXJrJTIwYWJzdHJhY3QlMjBuZW9uJTIwcHVycGxlfGVufDB8fHx8MTc3ODQ1MDIxMXww&ixlib=rb-4.1.0&q=85";

export default function Comunidad() {
  return (
    <section
      id="comunidad"
      className="relative py-24 md:py-32"
      data-testid="comunidad-section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-fuchsia-500/30 bg-zinc-950"
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `url(${DISCORD_BG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-fuchsia-950/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.35),transparent_55%)]" />

          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 p-10 md:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-500/15 px-3 py-1 text-[11px] uppercase tracking-widest text-fuchsia-200">
                <MessagesSquare size={12} /> Comunidad
              </span>
              <h2 className="font-display mt-4 text-4xl md:text-5xl lg:text-6xl font-black leading-[1] tracking-tight">
                Únete a nuestro{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                  Discord
                </span>
                .
              </h2>
              <p className="mt-5 text-zinc-300 text-lg max-w-xl leading-relaxed">
                Conoce a otros jugadores, entérate de eventos, sorteos y nuevas modalidades antes que nadie. La comunidad de MineLow te espera.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://dsc.gg/minelow"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 px-7 py-4 text-base font-bold text-white shadow-neon transition-transform hover:scale-[1.03]"
                  data-testid="discord-primary-cta"
                >
                  <MessagesSquare size={18} />
                  Entrar al Discord
                  <ExternalLink
                    size={16}
                    className="opacity-70 group-hover:translate-x-0.5 transition"
                  />
                </a>
                <a
                  href="https://discord.gg/QmxVDpBa4e"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-fuchsia-500/40 bg-white/5 hover:bg-white/10 hover:border-fuchsia-400 px-7 py-4 text-base font-semibold text-fuchsia-200 transition"
                  data-testid="discord-secondary-cta"
                >
                  Invite directo
                </a>
              </div>

              <div className="mt-8 flex items-center gap-5 text-sm text-zinc-400">
                <div className="flex -space-x-2">
                  {["#d946ef", "#8b5cf6", "#ec4899", "#a855f7"].map((c, i) => (
                    <span
                      key={i}
                      className="w-7 h-7 rounded-full border-2 border-black"
                      style={{ background: c }}
                    />
                  ))}
                </div>
                Comunidad activa diariamente
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 content-start">
              {[
                {
                  icon: Users,
                  k: "Comunidad",
                  v: "Jugadores activos cada día compartiendo partidas y consejos.",
                },
                {
                  icon: Bell,
                  k: "Anuncios",
                  v: "Notificaciones de mantenimientos, eventos y nuevas modalidades.",
                },
                {
                  icon: MessagesSquare,
                  k: "Soporte",
                  v: "Equipo de staff disponible para resolver tus dudas.",
                },
                {
                  icon: ExternalLink,
                  k: "Eventos",
                  v: "Sorteos, torneos PvP y recompensas exclusivas para miembros.",
                },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.k}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur p-5 hover:border-fuchsia-500/40 hover:bg-black/60 transition"
                  >
                    <Icon size={20} className="text-fuchsia-300" />
                    <div className="mt-3 font-semibold text-white">{f.k}</div>
                    <div className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {f.v}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
