import React from "react";
import { MessagesSquare, Server, Heart } from "lucide-react";

const LOGO =
  "https://customer-assets.emergentagent.com/job_663fc127-e15f-4ebe-8301-9aca4f29ff71/artifacts/8y8ukcvm_image.png";

export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-xl"
      data-testid="main-footer"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={LOGO}
              alt="MineLow"
              className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(217,70,239,0.55)]"
            />
            <div className="font-display text-xl font-extrabold">
              <span className="text-white">MINE</span>
              <span className="bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                LOW
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm text-zinc-400 max-w-sm leading-relaxed">
            Servidor de Minecraft Java & Bedrock con BoxPvP temática Plants vs Zombies. Próximamente nuevas modalidades.
          </p>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-widest text-zinc-500">
            Enlaces
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href="#inicio"
                className="text-zinc-300 hover:text-fuchsia-300 transition"
                data-testid="footer-link-inicio"
              >
                Inicio
              </a>
            </li>
            <li>
              <a
                href="#modalidades"
                className="text-zinc-300 hover:text-fuchsia-300 transition"
                data-testid="footer-link-modalidades"
              >
                Modalidades
              </a>
            </li>
            <li>
              <a
                href="#guias"
                className="text-zinc-300 hover:text-fuchsia-300 transition"
                data-testid="footer-link-guias"
              >
                Guías
              </a>
            </li>
            <li>
              <a
                href="#comunidad"
                className="text-zinc-300 hover:text-fuchsia-300 transition"
                data-testid="footer-link-comunidad"
              >
                Comunidad
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-widest text-zinc-500">
            Conexión
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2 text-zinc-300">
              <Server size={14} className="text-fuchsia-300" />
              <span className="font-mono">minelow.us</span>
            </li>
            <li className="flex items-center gap-2 text-zinc-300">
              <Server size={14} className="text-violet-300" />
              <span className="font-mono">Puerto Bedrock: 19132</span>
            </li>
            <li>
              <a
                href="https://dsc.gg/minelow"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-fuchsia-300 hover:text-fuchsia-200 transition"
                data-testid="footer-discord-link"
              >
                <MessagesSquare size={14} />
                dsc.gg/minelow
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <span>
            © {new Date().getFullYear()} MineLow. Todos los derechos reservados.
          </span>
          <span className="inline-flex items-center gap-1.5">
            Hecho con{" "}
            <Heart size={12} className="text-fuchsia-400 fill-fuchsia-400" /> por
            la comunidad MineLow.
          </span>
        </div>
      </div>
    </footer>
  );
}
