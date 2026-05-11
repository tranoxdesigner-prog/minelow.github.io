# MineLow — Landing Web (PRD)

## Problem Statement (original)
"Hazme una pagina web profesional con animaciones de entrada y animaciones de la pagina, y que sea super bonita y de modalidades pon que tenemos la de PvZ (plantas vs zombies) Box PvP proximamente otras modalidades, haz guias como de un servidor de minecraft y discord, la ip de minecraft es minelow.us y el puerto 19132, y el discord: https://dsc.gg/minelow, de colores quiero como los que hay en el logo, el discord que te envie aqui: https://discord.gg/QmxVDpBa4e, el servidor es Java y Bedrock y por ultimo arregla lo de modalidades ya que solo es un BOXPVP con tematica PvZ"

## Stack
- Frontend-only React (CRA) + Tailwind CSS + framer-motion + lucide-react.
- Backend (FastAPI) presente solo como placeholder (`/api/health`) para que supervisor no falle. Sin lógica de negocio (la web es estática por decisión del usuario).

## Core Requirements (User confirmed)
- Secciones: Inicio (hero + IP) · Modalidades · Guías · Comunidad · Footer.
- Guías: Java + Bedrock (paso a paso) + Reglas básicas.
- IP estática (sin estado en vivo del servidor).
- Solo frontend (sin backend funcional).
- Una sola modalidad activa: **BoxPvP – Temática Plants vs Zombies** + cards "Próximamente".
- Discord principal: https://dsc.gg/minelow · Secundario: https://discord.gg/QmxVDpBa4e
- IP: `minelow.us` · Puerto Bedrock: `19132` · Compatible Java + Bedrock.
- Estética: colores del logo (magenta/fucsia, violeta eléctrico, negro profundo, blanco).

## Update (Jan 2026 — rediseño)
- **Todos los enlaces de Discord** ahora apuntan a `https://discord.gg/QmxVDpBa4e` (eliminado dsc.gg/minelow).
- **Layout rediseñado** estilo `minelow-nexus.preview.emergentagent.com`: hero centrado, logo arriba, headline "La aventura te **espera**" con palabra en gradiente fucsia.
- IP en formato pill: `minelow.us:19132` + botón **Copiar IP** + botón **Unirse al Discord** al lado.
- **Marquee** infinito "MINELOW · MINELOW · ÚNETE AHORA" debajo del hero.
- Nuevas secciones añadidas: **FAQ** (acordeón con 6 preguntas) y **Tienda** (banner "próximamente" con grid de tipos de productos: Rangos VIP, Cosméticos, Cofres, Bundles).
- **Guías** rediseñadas como dos cards en grid: "Cómo conectarte al servidor" + "Únete al Discord", cada una con pasos numerados.
- **Comunidad** ahora con grid de 4 stat cards (Comunidad activa · PvZ + más · 24/7 · Bedrock).
- Navbar incluye nuevos links: FAQ y Tienda.
- Fondo con line-grid (estilo blueprint) en vez de dot-grid puro.

## What's been implemented (Jan 2026)
- Navbar sticky con glassmorphism, logo animado, links de anclas y CTA a Discord.
- Hero con logo flotante + anillo cónico rotando, headline animado, click-to-copy de IP y Puerto Bedrock, stats row.
- Sección Modalidades en bento grid: card grande destacada de BoxPvP PvZ (gradient fucsia/verde tóxico, features, CTA) + dos cards "Próximamente" bloqueadas.
- Sección Guías con tabs (Java / Bedrock / Reglas) y pasos numerados animados; panel lateral con IP y puerto.
- Sección Comunidad: gran CTA tipo banner con doble botón a Discord (dsc.gg/minelow + invite directo) y grid de beneficios.
- Footer con logo, enlaces, datos de conexión y redes.
- Fondo global animado (orbes flotantes, dot grid, viñeta, grain).
- Animaciones de entrada (framer-motion scroll reveals), hover micro-interacciones, parallax sutil.
- `data-testid` añadidos a todos los elementos interactivos.

## Files
- `/app/frontend/src/App.js` (root)
- `/app/frontend/src/components/Navbar.js`
- `/app/frontend/src/components/Hero.js` (click-to-copy IP + puerto)
- `/app/frontend/src/components/Modalidades.js`
- `/app/frontend/src/components/Guias.js`
- `/app/frontend/src/components/Comunidad.js`
- `/app/frontend/src/components/Footer.js`
- `/app/frontend/src/components/BackgroundFX.js`
- Tailwind config con paleta neon + animaciones custom.

## Backlog / Ideas P1
- Estado del servidor en vivo (mcsrvstat.us) — jugadores online / ping.
- Galería de screenshots / video del BoxPvP PvZ.
- Sección de TOP players o ranking semanal.
- Tienda / VIP page.
- i18n EN/ES toggle.

## P0 remaining
- Ninguno. MVP completo según requisitos del usuario.
