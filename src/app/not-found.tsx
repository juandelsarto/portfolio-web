import Link from "next/link";

import es from "../../messages/es.json";

import { InlineScript } from "@/components/site/inline-script";
import { ThemeInit } from "@/components/site/theme-init";
import { fontVariables } from "@/lib/fonts";
import { themeScript } from "@/lib/theme";

import "@/styles/globals.css";

// 404 fuera de un idioma (por ejemplo, un archivo que no existe). Las rutas
// de páginas pasan por /es y usan app/[locale]/not-found.tsx. Acá no hay
// next-intl: el texto sale directo de messages/es.json, y el tema y las
// fuentes se cargan igual que en el layout del idioma. Next monta esta página
// como página de error y el script de <head> no queda aplicado: ThemeInit
// vuelve a poner data-theme antes de pintar.
const t = es.NotFound;

export default function RootNotFound() {
  return (
    <html lang="es" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Script propio y estático, sin datos de usuarios. */}
        <InlineScript html={themeScript} />
      </head>
      <body className="flex min-h-dvh flex-col items-start justify-center gap-6 p-8">
        <ThemeInit />
        <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
          {t.label}
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          {t.title}
        </h1>
        <Link
          href="/es"
          className="rounded-sm font-medium text-brand underline underline-offset-4"
        >
          {t.back}
        </Link>
      </body>
    </html>
  );
}
