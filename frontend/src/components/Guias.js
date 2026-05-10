import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Smartphone, Shield, BookOpen, ChevronRight } from "lucide-react";

const TABS = [
  { id: "java", label: "Java", icon: Monitor },
  { id: "bedrock", label: "Bedrock", icon: Smartphone },
  { id: "reglas", label: "Reglas", icon: Shield },
];

const JAVA_STEPS = [
  { t: "Abre Minecraft Java", d: "Lanza Minecraft Java Edition (versión 1.16 o superior recomendada)." },
  { t: "Multijugador", d: "En el menú principal selecciona 'Multijugador'." },
  { t: "Añadir servidor", d: "Pulsa 'Añadir servidor' y escribe un nombre, por ejemplo: MineLow." },
  { t: "Pega la IP", d: "En 'Dirección del servidor' escribe: minelow.us" },
  { t: "¡Conéctate!", d: "Guarda, selecciona el servidor y pulsa 'Unirse al servidor'." },
];

const BEDROCK_STEPS = [
  { t: "Abre Minecraft Bedrock", d: "Disponible en Windows, móvil, consolas y tablets." },
  { t: "Jugar → Servidores", d: "En el menú principal entra en 'Jugar' y luego en la pestaña 'Servidores'." },
  { t: "Añadir servidor", d: "Pulsa 'Añadir servidor' al final del listado." },
  { t: "Completa los datos", d: "Nombre: MineLow · Dirección: minelow.us · Puerto: 19132" },
  { t: "Conectar", d: "Guarda y pulsa 'Jugar'. ¡Ya estás dentro!" },
];

const REGLAS = [
  { t: "Respeto ante todo", d: "Prohibido el uso de insultos, lenguaje ofensivo, racismo o discriminación." },
  { t: "Nada de hacks", d: "El uso de cheats, X-Ray, KillAura o cualquier modificación injusta resulta en ban." },
  { t: "Sin spam ni publicidad", d: "Está prohibido el spam en el chat y la publicidad de otros servidores." },
  { t: "Bugs y exploits", d: "Reporta cualquier bug al staff. Aprovecharte de ellos es motivo de sanción." },
  { t: "Convivencia sana", d: "Diviértete y deja que los demás también disfruten la partida." },
];

const stepVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, delay: i * 0.08 },
  }),
};

export default function Guias() {
  const [active, setActive] = useState("java");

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
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] uppercase tracking-widest text-fuchsia-200">
            <BookOpen size={12} /> Guías
          </div>
          <h2 className="font-display mt-4 text-4xl md:text-5xl font-black tracking-tight">
            Conéctate en{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              segundos
            </span>
            .
          </h2>
          <p className="mt-4 text-zinc-400 text-lg">
            Sigue los pasos según tu versión. Compatible con Java y Bedrock.
          </p>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Guías"
            className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = active === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(t.id)}
                  data-testid={`guide-tab-${t.id}`}
                  className={`relative flex items-center gap-3 rounded-2xl px-5 py-4 text-left transition-all duration-300 border whitespace-nowrap ${
                    isActive
                      ? "bg-fuchsia-600/15 border-fuchsia-500/50 text-white shadow-neon-sm"
                      : "bg-zinc-950/60 border-white/10 text-zinc-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isActive
                        ? "bg-gradient-to-br from-fuchsia-600 to-violet-700 text-white"
                        : "bg-white/5 text-zinc-300"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="font-semibold">{t.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="guide-tab-indicator"
                      className="ml-auto"
                    >
                      <ChevronRight size={16} className="text-fuchsia-300" />
                    </motion.span>
                  )}
                </button>
              );
            })}

            <div className="hidden lg:block mt-6 rounded-2xl border border-white/10 bg-zinc-950/60 p-5">
              <div className="text-[10px] uppercase tracking-widest text-zinc-500">
                IP del servidor
              </div>
              <div className="font-mono text-lg font-bold text-white mt-1">
                minelow.us
              </div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 mt-3">
                Puerto Bedrock
              </div>
              <div className="font-mono text-lg font-bold text-white mt-1">
                19132
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative rounded-3xl border border-white/10 bg-zinc-950/70 overflow-hidden min-h-[480px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.12),transparent_60%)]" />
            <div className="relative p-8 md:p-10">
              <AnimatePresence mode="wait">
                {active === "java" && (
                  <GuideContent
                    key="java"
                    title="Conectarse desde Java"
                    subtitle="Para Minecraft Java Edition · PC"
                    steps={JAVA_STEPS}
                  />
                )}
                {active === "bedrock" && (
                  <GuideContent
                    key="bedrock"
                    title="Conectarse desde Bedrock"
                    subtitle="Móvil, Windows 10/11, consolas y tablets"
                    steps={BEDROCK_STEPS}
                    extraNote={
                      <span>
                        Recuerda usar el <span className="text-fuchsia-300 font-semibold">puerto 19132</span> en Bedrock.
                      </span>
                    }
                  />
                )}
                {active === "reglas" && (
                  <GuideContent
                    key="reglas"
                    title="Reglas básicas"
                    subtitle="Mantén el servidor un buen lugar para todos"
                    steps={REGLAS}
                    numbered={false}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GuideContent({ title, subtitle, steps, extraNote, numbered = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
    >
      <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white">
        {title}
      </h3>
      <p className="text-zinc-400 mt-1">{subtitle}</p>

      <ol className="mt-8 space-y-4">
        {steps.map((s, i) => (
          <motion.li
            key={s.t}
            custom={i}
            variants={stepVariants}
            initial="hidden"
            animate="visible"
            className="group flex gap-4 rounded-2xl border border-white/5 bg-white/[0.025] hover:bg-white/[0.05] hover:border-fuchsia-500/30 transition p-5"
          >
            <div className="relative shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-600/30 to-violet-700/30 border border-fuchsia-500/30 flex items-center justify-center font-display font-extrabold text-fuchsia-200">
                {numbered ? i + 1 : "·"}
              </div>
            </div>
            <div>
              <div className="font-semibold text-white">{s.t}</div>
              <div className="text-sm text-zinc-400 mt-1 leading-relaxed">
                {s.d}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>

      {extraNote && (
        <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-2 text-sm text-fuchsia-100">
          {extraNote}
        </div>
      )}
    </motion.div>
  );
}
