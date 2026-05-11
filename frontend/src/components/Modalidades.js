import React from "react";
import { motion } from "framer-motion";
import { Swords, Sprout, Skull, Lock, Sparkles } from "lucide-react";

const fade = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

export default function Modalidades() {
  return (
    <section
      id="modalidades"
      className="relative py-24 md:py-32"
      data-testid="modalidades-section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fade}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-fuchsia-200">
            · Modalidades ·
          </div>
          <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            Elige tu forma de{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent italic">
              jugar
            </span>
          </h2>
          <p className="mt-5 text-zinc-400 text-lg leading-relaxed">
            Por ahora tenemos un modo estrella — <strong className="text-white">BoxPvP con temática Plantas vs Zombies</strong> — y muchas modalidades más en camino.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Featured PvZ card */}
          <motion.article
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0}
            whileHover={{ y: -6 }}
            className="group relative md:col-span-2 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 hover:border-fuchsia-500/50 hover:shadow-[0_0_45px_rgba(217,70,239,0.25)] transition-all duration-500"
            data-testid="modalidad-pvz-card"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-950/70 to-green-900/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(217,70,239,0.25),transparent_55%)]" />

            <div className="relative p-8 md:p-10 h-full flex flex-col min-h-[440px]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/15 border border-green-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-green-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Disponible
                </span>
                <span className="rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-fuchsia-300">
                  Destacado
                </span>
              </div>

              <div className="mt-8 flex items-start gap-4">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 bg-fuchsia-500/40 blur-xl rounded-2xl" />
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-violet-700 flex items-center justify-center shadow-neon">
                    <Swords size={28} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white">
                    BoxPvP <span className="text-green-400">·</span>{" "}
                    <span className="bg-gradient-to-r from-fuchsia-300 to-green-300 bg-clip-text text-transparent">
                      Temática Plantas vs Zombies
                    </span>
                  </h3>
                  <p className="mt-3 text-zinc-300 max-w-xl leading-relaxed">
                    Nuestro modo principal: arenas BoxPvP con una temática única de Plantas vs Zombies. Kits, cofres, combates rápidos y un ambiente cargado de personalidad.
                  </p>
                </div>
              </div>

              <ul className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                {[
                  { i: <Sprout size={16} />, t: "Kits PvZ únicos" },
                  { i: <Skull size={16} />, t: "Loot exclusivo" },
                  { i: <Swords size={16} />, t: "Combate balanceado" },
                  { i: <Sparkles size={16} />, t: "Eventos diarios" },
                ].map((f) => (
                  <li
                    key={f.t}
                    className="flex items-center gap-2 rounded-xl bg-white/[0.04] border border-white/5 px-3 py-2.5 text-zinc-200"
                  >
                    <span className="text-fuchsia-300">{f.i}</span>
                    {f.t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8 flex items-center gap-4 flex-wrap">
                <a
                  href="#guias"
                  className="inline-flex items-center gap-2 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 transition px-6 py-3 text-sm font-bold text-white shadow-neon-sm"
                  data-testid="modalidad-pvz-cta"
                >
                  Cómo jugar
                </a>
                <span className="text-xs text-zinc-500 font-mono">
                  IP: minelow.us:19132
                </span>
              </div>
            </div>
          </motion.article>

          {/* Coming soon card */}
          <motion.article
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 hover:border-violet-500/40 transition-all duration-500 min-h-[440px]"
            data-testid="modalidad-soon"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.22),transparent_55%)]" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(217,70,239,0.18) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />

            <div className="relative p-7 h-full flex flex-col">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-zinc-300">
                  <Lock size={11} /> Próximamente
                </span>
              </div>

              <div className="mt-10">
                <div className="font-display text-3xl font-black text-white/90">
                  Más Modalidades
                </div>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Nuevos modos en desarrollo. Vota tus favoritos en Discord y participa en las pruebas internas.
                </p>
              </div>

              <div className="mt-auto pt-6 flex items-center gap-2 text-xs text-zinc-500">
                <span className="w-2 h-2 rounded-full bg-violet-500/70 animate-pulse" />
                En desarrollo
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
