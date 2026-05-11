import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Sparkles, Crown, Gift, MessagesSquare } from "lucide-react";

const DISCORD_URL = "https://discord.gg/QmxVDpBa4e";

export default function Tienda() {
  return (
    <section
      id="tienda"
      className="relative py-24 md:py-32"
      data-testid="tienda-section"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-fuchsia-500/30 bg-zinc-950"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-fuchsia-950/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.35),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.2),transparent_55%)]" />

          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10 p-10 md:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/40 bg-fuchsia-500/15 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-fuchsia-200">
                · Tienda ·
              </span>
              <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl font-black leading-[1] tracking-tight">
                Tienda{" "}
                <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent italic">
                  próximamente
                </span>
              </h2>
              <p className="mt-6 text-zinc-300 text-lg max-w-xl leading-relaxed">
                Estamos preparando rangos, cosméticos y ventajas exclusivas. Apoya el servidor y desbloquea beneficios únicos. Anunciaremos el lanzamiento en Discord.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 px-6 py-3.5 text-sm font-bold text-white shadow-neon-sm transition-transform hover:scale-[1.03]"
                  data-testid="tienda-discord-cta"
                >
                  <MessagesSquare size={16} />
                  Avísame en Discord
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-zinc-200">
                  <ShoppingBag size={16} className="text-fuchsia-300" />
                  En desarrollo
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 content-start">
              {[
                { icon: Crown, t: "Rangos VIP", d: "Beneficios exclusivos in-game." },
                { icon: Sparkles, t: "Cosméticos", d: "Personaliza tu estilo de juego." },
                { icon: Gift, t: "Cofres", d: "Loot y recompensas premium." },
                { icon: ShoppingBag, t: "Bundles", d: "Packs especiales y descuentos." },
              ].map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.t}
                    className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur p-5 hover:border-fuchsia-500/40 transition"
                  >
                    <Icon size={20} className="text-fuchsia-300" />
                    <div className="mt-3 font-semibold text-white">{p.t}</div>
                    <div className="text-xs text-zinc-400 mt-1 leading-relaxed">
                      {p.d}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
