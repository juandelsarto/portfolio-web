# portfolio-web

Portfolio de Juan Cruz Del Sarto, Design Engineer · UI y Design Systems. Repo público, sin licencia de reutilización ("Todos los derechos reservados").

## Fuentes de verdad

- **Roadmap (Claude Doc):** https://claude.ai/artifact/ChiVWNeRbjRBAhy9EbgEFB. Si una tarjeta y el roadmap no coinciden, manda el roadmap.
- **Copy aprobado (Claude Doc "Copy del portfolio v6", 23 nov):** https://claude.ai/artifact/TaNJXopPqnBiyP17KXAxEB. Reemplaza al v5, que queda como archivo.
- **Tareas:** Trello, tablero "Roadmap v1". Leer antes la tarjeta "[E0] Guía AI-first: contexto, enlaces y reglas". Si el tablero y el roadmap no coinciden, manda el roadmap.
- **Figma:** https://www.figma.com/design/97wrwaLaTwCkXsBu5HErRg/Portfolio-JCDS-%E2%80%94-Wireframes-v2 (fileKey `97wrwaLaTwCkXsBu5HErRg`). Usar el MCP de Figma con create_session y la skill figma-use antes de editar.

## Proyecto

Roadmap reescrito el 22 nov: piezas propias, cortas y terminadas; la experiencia en empresas va como hitos. Objetivo: abrir oportunidades laborales en Argentina y LatAm, con Contacto como CTA principal y el CV como apoyo.

- **Home:** Hero · 01 Trabajo · 02 Trayectoria · 03 Sobre mí (con Cómo trabajo) · Contacto. Cada pieza tiene su página.
- **Trabajo:** una sola sección que junta apps chicas, componentes y experimentos (reemplaza a Proyectos y Lab). Filtros: Todo · Apps · Componentes · Experimentos. Las apps van como filas destacadas y las piezas chicas en una grilla de cards compactas; la demo se activa en hover.
- **Piezas del lanzamiento (Etapa 7):** Boarding RSVP (app, Etapa 3), Calendario familiar, Extractor de paleta y Cuotas o contado (Etapa 4). Después, de a una: Combinador tipográfico, Asesor de raquetas y Editor de SVG.
- **Trayectoria:** un puesto por fila con empresa, rol, años y un resumen breve de la labor; el detalle se despliega. Se cuenta qué se hizo y en qué tipo de producto, sin nombrar clientes ni usar código de las empresas.
- **Página de pieza (plantilla única):** Ficha (tipo, rol, versión, stack, links) · Demo embebida · Por qué lo hice · Decisiones (2 a 4) · Cómo funciona (opcional en piezas chicas) · Números (solo reales y medidos) · Qué aprendí y qué sigue. Cierre con anterior y siguiente, también con teclado. El Asesor de raquetas suma en Cómo funciona el diagrama del agente y el video del modo con LLM local.
- **Identidad visual:** una sola identidad (Core) con tema claro y oscuro, elegido con `data-theme` en `<html>`, sin parpadeo al cargar. Paleta Core: fondo `#f8f8fa` / navy `#041020`, texto navy / `#f8f8fa`, acento naranja `#c03b16` / `#e7552e`. Tipografía: títulos en Afacad Flux (Bold desde 36 px, SemiBold debajo), cuerpo en Nunito Sans y mono en JetBrains Mono. Tokens en Figma: colecciones `Primitivos` y `Semánticos` (modos Claro y Oscuro), con la sintaxis CSS en cada variable (`var(--color-bg-page)`, etc.). Logo: la cara en color acento, siempre visible en el header; el monograma JC (Afacad Flux, sin fondo, color acento) solo se usa en el favicon de 16 px. Ya no hay skins como identidad del sitio: sus logos quedan archivados y el header los recorre en hover como guiño (`LogoSkins`, ver `docs/logo.md`). Se mantienen a propósito: pueden volver a usarse en el futuro.
- **Idiomas:** `/es` por defecto; `/en` completo antes del lanzamiento (Etapa 5).
- **Contenido:** cada pieza es un MDX con su ficha en el frontmatter validado con Zod y su demo. En producción solo se ven las piezas publicadas; nunca un estado vacío ni "Próximamente".
- **Reglas de cada pieza:** entra en 1 a 3 fines de semana (si no, se recorta), se publica terminada y crece por versiones. Demos sin backend: datos ficticios en un adaptador local.

## Stack

Next.js (App Router) · TypeScript estricto · pnpm · Tailwind v4 + shadcn/ui (Radix) · tokens como CSS custom properties (primitivos → semánticos), `@layer` y container queries · MDX · next-intl · Vitest · Playwright + axe · Vercel. Dominio: juancruzdelsarto.com (con `noindex` hasta el lanzamiento, Etapa 7).

**Animación:** primero CSS (scroll-driven animations, view transitions, transiciones). Motion (motion.dev) solo como diferencial donde CSS no alcanza, con `LazyMotion` y solo en los componentes que lo necesitan. Siempre respetar `prefers-reduced-motion`. Las animaciones de las secciones, el fondo interactivo del hero, los fondos y las transiciones entre páginas son la Etapa 6 (animación y pulido de UI), después de las piezas y la versión en inglés y antes del lanzamiento.

## Comandos

Node 22 y pnpm (versión fijada en `packageManager`; activar con `corepack enable`).

- `pnpm install`: instala dependencias.
- `pnpm dev`: servidor local en http://localhost:3000.
- `pnpm build` / `pnpm start`: build de producción y servidor.
- `pnpm lint`: ESLint (Next, TypeScript y jsx-a11y recomendado).
- `pnpm format` / `pnpm format:check`: Prettier (ordena las clases de Tailwind).
- `pnpm typecheck`: genera los tipos de rutas de Next (`next typegen`) y corre `tsc --noEmit`.
- `pnpm test`: tests unitarios con Vitest (`tests/unit/` y `src/**/*.test.ts`).
- `pnpm tokens:build` / `pnpm logo:build`: regeneran `tokens.css` y `logo-markup.ts` desde sus fuentes.
- `pnpm perf`: Lighthouse CI contra el build de producción con el presupuesto de `lighthouserc.json` (hay que correr `pnpm build` antes). Detalle en `docs/performance.md`.
- `pnpm test:e2e`: tests end-to-end con Playwright (`tests/e2e/`) contra el build de producción; `work.spec.ts` corre contra `pnpm dev` (puerto 3200) para ver los borradores. La primera vez, `pnpm exec playwright install chromium`.

El CI (`.github/workflows/ci.yml`) corre install, lint, formato, typecheck, test y build en cada PR, y un segundo job con los tests end-to-end (axe en los dos temas, teclado, reflow desde 320 px) en Chromium, Firefox y WebKit. Husky + lint-staged corren ESLint y Prettier sobre los archivos del commit.

**Deploy (Vercel):** cada PR tiene su preview (el bot de Vercel comenta el link en el PR; ahí se ven los borradores de Trabajo) y `main` se publica sola en producción. Nada se indexa: meta `robots`, `robots.txt` y el header `X-Robots-Tag` salen de `siteConfig.indexable`, que solo pasa a `true` con `NEXT_PUBLIC_INDEXABLE=true` en producción (Etapa 7). Las URLs absolutas de los metadatos usan la del deploy (`getBaseUrl()` en `src/lib/site.ts`).

## Estructura

- `src/app`: rutas (App Router). Las páginas viven en `src/app/[locale]/` (`/es`, `/en`); `src/proxy.ts` (next-intl) redirige `/` a `/es` y, hasta la Etapa 5, `/en` a `/es`.
- `messages/es.json` y `messages/en.json`: todo el texto del sitio (next-intl). Nunca texto fijo en los componentes: `useTranslations` / `getTranslations`. Las dos tienen las mismas claves (lo verifica un test); `en.json` va vacío hasta la Etapa 5.
- `src/i18n`: `routing.ts` (idiomas, `ENGLISH_ENABLED`), `navigation.ts` (`Link` y `redirect` que conservan el idioma; usarlos en lugar de `next/link`) y `request.ts`.
- `src/components/ui`: componentes de shadcn/ui.
- `src/components/site`: componentes propios del sitio.
- `src/styles/globals.css`: Tailwind v4 (CSS-first), `@theme inline` que conecta las variables con las utilidades y la variante `dark` ligada a `data-theme="dark"`.
- `src/styles/tokens`: tokens de color. `tokens.json` (exportado de Figma: primitivos y semánticos en claro y oscuro) es la fuente; `pnpm tokens:build` genera `tokens.css`. En `globals.css`, `@theme inline` los conecta con las utilidades (nombres de shadcn más roles propios: `bg-inverse`, `bg-selected`, `text-brand`, `border-line-strong`…).
- `src/content/work/<slug>/es.mdx`: una pieza de Trabajo por carpeta (`en.mdx` desde la Etapa 5). El frontmatter es la ficha, validada con Zod en `src/lib/work-schema.ts` (un archivo inválido rompe el build); el cuerpo MDX es "Cómo funciona". `status: borrador` solo se ve en desarrollo y en los previews de Vercel; `status: publicada` exige demo (`demoUrl`, se embebe en un iframe), captura (`cover`, en `public/work/`), por qué, 2 a 4 decisiones, stack, qué sigue y el repo (o `repoPrivate: true`). Publicar una pieza es agregar su carpeta con el MDX y la captura. Página: `/[locale]/work/<slug>`.
- `src/lib`: utilidades y configuración (`site.ts`: nombre, links, `indexable`, `getBaseUrl()`).
- Metadatos: en `src/app/[locale]/layout.tsx` (título, descripción, canónica, Open Graph, Twitter e íconos). Imagen OG y de Twitter: `opengraph-image.png` y `twitter-image.png` en `src/app/[locale]/` (frame "og-image-1200x630" de Figma). Favicons en `public/icons/` (16 px monograma y 32 px logo, claro y oscuro; Apple 180 px) y `src/app/favicon.ico`.
- `tests/unit` y `tests/e2e`.
- `/dev/ui`: página interna para revisar componentes; da 404 en producción.

Next.js 16 tiene cambios respecto de versiones anteriores: leer `AGENTS.md` y la guía en `node_modules/next/dist/docs/` antes de usar una API que no conozcas.

## Estilos y componentes

- **Regla:** nunca colores, radios, sombras ni tipografías sueltos (hex, `rgb()`, `bg-white`, `bg-zinc-500`, `rounded-[6px]`…). Siempre utilidades que salen de tokens (`bg-primary`, `text-muted-foreground`, `rounded-lg`).
- **Agregar un componente de shadcn/ui:** `pnpm dlx shadcn@latest add <componente>` (usa `components.json`: estilo new-york, base neutral, `src/components/ui`). Después revisar el archivo generado y reemplazar cualquier color fijo por su token (por ejemplo, `text-white` → `text-destructive-foreground`), agregarlo a `/dev/ui` y correr `pnpm lint` y `pnpm test`.
- Componentes propios del sitio en `src/components/site`, construidos sobre los de `ui`.

## Flujo de trabajo

- `main` está protegida: todo entra por PR y el check de CI tiene que pasar.
- Ramas: `e<etapa>/<slug-de-tarjeta>`, con el número de etapa del roadmap (ej. `e1/tokens`, `e4/extractor-paleta`).
- Commits convencionales: `feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`.
- Un PR por tarjeta, con el link de la tarjeta y la plantilla completa (capturas en tema claro y oscuro y checklist de accesibilidad).
- Al terminar una tarjeta: comentar en Trello qué se hizo, con links y decisiones.

## Reglas

- Copy en español rioplatense profesional; en inglés solo los términos del glosario. Sin métricas inventadas: los números son solo medidos y reales (performance, tests, uso propio); si una pieza no tiene, la sección no aparece.
- Datos de todos los proyectos ficticios. Nunca usar código, marcas ni datos de Around, Mercado Libre u otras empresas.
- Asesor de raquetas: tienda ficticia y propia; sin LLM ni tokens en producción, y la pieza lo dice; sin formularios que capturen datos y sin cobro real.
- Nunca publicar código, pantallas ni clientes de Around, Mercado Libre u otra empresa. Figma se comparte en solo lectura.
- Sin teléfono, dirección ni indicador de disponibilidad en el sitio.
- Accesibilidad WCAG 2.2 AA como piso, en los dos temas.
- Ante una decisión que el roadmap no define: proponer 2 o 3 opciones en la tarjeta y esperar la respuesta de Juan.
