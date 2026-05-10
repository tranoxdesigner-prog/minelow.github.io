import React from "react";
import { motion } from "framer-motion";
import { Swords, Sprout, Skull, Lock, Sparkles } from "lucide-react";

const PVZ_BG =
  "https://images.unsplash.com/photo-1762278804772-6f5bb8eea759?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxkYXJrJTIwYWJzdHJhY3QlMjBuZW9uJTIwcHVycGxlfGVufDB8fHx8MTc3ODQ1MDIxMXww&ixlib=rb-4.1.0&q=85";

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
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] uppercase tracking-widest text-fuchsia-200">
            <Sparkles size={12} /> Modalidades
          </div>
          <h2 className="font-display mt-4 text-4xl md:text-5xl font-black tracking-tight">
            Una arena.{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Infinitas batallas.
            </span>
          </h2>
          <p className="mt-4 text-zinc-400 text-lg leading-relaxed">
            Actualmente el servidor cuenta con <strong className="text-white">BoxPvP de temática Plants vs Zombies</strong>. Pronto sumaremos más modalidades — quédate atento.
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
            className="group relative md:col-span-2 row-span-2 overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 hover:border-fuchsia-500/50 hover:shadow-[0_0_45px_rgba(217,70,239,0.25)] transition-all duration-500"
            data-testid="modalidad-pvz-card"
          >
            {/* BG image */}
            <div
              className="absolute inset-0 opacity-30 group-hover:opacity-50 transition duration-700"
              style={{
                backgroundImage: `url(${PVZ_BG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            {/* gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-950/70 to-green-900/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.18),transparent_55%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(217,70,239,0.25),transparent_55%)]" />

            <div className="relative p-8 md:p-10 h-full flex flex-col min-h-[460px]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/15 border border-green-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-green-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Activo ahora
                </span>
                <span className="rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-fuchsia-300">
                  Destacado
                </span>
              </div>

              <div className="mt-8 flex items-start gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-fuchsia-500/40 blur-xl rounded-2xl" />
                  <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-violet-700 flex items-center justify-center shadow-neon">
                    <Swords size={28} className="text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-black tracking-tight text-white">
                    BoxPvP{" "}
                    <span className="text-green-400">·</span>{" "}
                    <span className="bg-gradient-to-r from-fuchsia-300 to-green-300 bg-clip-text text-transparent">
                      Plantas vs Zombies
                    </span>
                  </h3>
                  <p className="mt-2 text-zinc-300 max-w-xl leading-relaxed">
                    Sumérgete en una arena de combate intensa con temática PvZ. Cofres, loot único, kits balanceados y rondas frenéticas. Pelea por la cima del top en cada partida.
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

              <div className="mt-auto pt-8 flex items-center gap-4">
                <a
                  href="#guias"
                  className="inline-flex items-center gap-2 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 transition px-6 py-3 text-sm font-bold text-white shadow-neon-sm"
                  data-testid="modalidad-pvz-cta"
                >
                  Cómo jugar
                </a>
                <span className="text-xs text-zinc-500 font-mono">
                  IP: minelow.us
                </span>
              </div>
            </div>
          </motion.article>

          {/* Coming soon cards */}
          {[1, 2].map((i) => (
            <motion.article
              key={i}
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/70 hover:border-violet-500/40 transition-all duration-500 min-h-[218px]"
              data-testid={`modalidad-soon-${i}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.18),transparent_55%)]" />
              <div className="absolute inset-0 opacity-30 bg-dot-grid" />

              <div className="relative p-7 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-zinc-300">
                    <Lock size={11} /> Próximamente
                  </span>
                  <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                </div>

                <div className="mt-8">
                  <div className="font-display text-2xl font-extrabold text-white/90">
                    ???
                  </div>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    Nueva modalidad en desarrollo. Únete al Discord para enterarte el día del lanzamiento.
                  </p>
                </div>

                <div className="mt-auto pt-6 flex items-center gap-2 text-xs text-zinc-500">
                  <span className="w-2 h-2 rounded-full bg-violet-500/70 animate-pulse" />
                  En desarrollo
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
