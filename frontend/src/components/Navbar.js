import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LOGO =
  "https://customer-assets.emergentagent.com/job_663fc127-e15f-4ebe-8301-9aca4f29ff71/artifacts/8y8ukcvm_image.png";

const DISCORD_URL = "https://discord.gg/QmxVDpBa4e";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#guias", label: "Guías" },
  { href: "#comunidad", label: "Comunidad" },
  { href: "#faq", label: "FAQ" },
  { href: "#tienda", label: "Tienda" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
      data-testid="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#inicio"
          className="flex items-center gap-3 group"
          data-testid="navbar-logo-link"
        >
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-xl bg-fuchsia-500/30 blur-md group-hover:bg-fuchsia-500/60 transition" />
            <img
              src={LOGO}
              alt="MineLow"
              className="relative w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(217,70,239,0.6)]"
            />
          </div>
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-white">MINE</span>
            <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              LOW
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition group"
              data-testid={`nav-link-${l.label.toLowerCase()}`}
            >
              {l.label}
              <span className="absolute left-4 right-4 bottom-1 h-px scale-x-0 group-hover:scale-x-100 origin-left bg-gradient-to-r from-fuchsia-500 to-pink-500 transition-transform duration-300" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="relative inline-flex items-center gap-2 rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold px-5 py-2.5 text-sm transition shadow-neon-sm"
            data-testid="navbar-discord-cta"
          >
            <span className="absolute inset-0 rounded-full bg-fuchsia-500/40 blur-lg -z-0" />
            <span className="relative">Unirse al Discord</span>
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-white/10 bg-white/5"
          data-testid="navbar-menu-toggle"
          aria-label="Abrir menú"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-black/90 backdrop-blur-xl"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-zinc-200 hover:text-fuchsia-400"
                  data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex justify-center items-center rounded-full bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-semibold px-5 py-3 text-sm"
                data-testid="mobile-discord-cta"
              >
                Unirse al Discord
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
