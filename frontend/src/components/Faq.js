import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "¿Para qué versiones está disponible?",
    a: "MineLow es compatible tanto con Minecraft Java Edition como con Bedrock Edition. Esto significa que puedes jugar desde PC, Xbox, PlayStation, Nintendo Switch, tablets y móviles. Recomendamos versión 1.16 o superior.",
  },
  {
    q: "¿El servidor es Premium o No Premium?",
    a: "El servidor admite cuentas Premium y, en algunos casos, jugadores No Premium pueden unirse vía Bedrock. Consulta el Discord para la información más actualizada.",
  },
  {
    q: "¿Cómo puedo ser Staff?",
    a: "Periódicamente abrimos postulaciones de Staff en el Discord. Sé un miembro activo, respetuoso y conocedor de las reglas — esos son nuestros candidatos ideales.",
  },
  {
    q: "¿Cuándo salen nuevas modalidades?",
    a: "Estamos trabajando en nuevas modalidades. Las anunciaremos primero en Discord junto con pruebas internas para miembros activos de la comunidad.",
  },
  {
    q: "¿Hay reglas en el servidor?",
    a: "Sí. Respeto a todos los jugadores, prohibición de hacks/cheats, nada de spam ni publicidad y reportar bugs en lugar de aprovecharlos. La lista completa está en el Discord.",
  },
  {
    q: "¿Puedo invitar a mis amigos?",
    a: "¡Por supuesto! Comparte la IP minelow.us (puerto 19132 si están en Bedrock) y el link del Discord. Cuanta más gente, mejores partidas.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="relative py-24 md:py-32"
      data-testid="faq-section"
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-fuchsia-200">
            · FAQ ·
          </div>
          <h2 className="font-display mt-5 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight">
            Preguntas{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent italic">
              frecuentes
            </span>
          </h2>
        </motion.div>

        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`rounded-2xl border bg-zinc-950/70 transition-colors ${
                  isOpen
                    ? "border-fuchsia-500/40 shadow-neon-sm"
                    : "border-white/10 hover:border-white/20"
                }`}
                data-testid={`faq-item-${i}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                  data-testid={`faq-toggle-${i}`}
                >
                  <span className="font-display text-lg md:text-xl font-bold text-white">
                    {f.q}
                  </span>
                  <span
                    className={`inline-flex w-9 h-9 rounded-full items-center justify-center transition ${
                      isOpen
                        ? "bg-fuchsia-600 text-white"
                        : "bg-white/5 text-zinc-300"
                    }`}
                  >
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-zinc-300 leading-relaxed">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
