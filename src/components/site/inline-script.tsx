"use client";

/**
 * Script inline que corre al parsear el HTML, antes del primer pintado (el
 * script del tema). Patrón de la guía de Next "Preventing flash before
 * hydration": en el servidor sale como `text/javascript` y el navegador lo
 * ejecuta; cuando React lo renderiza en el cliente (navegación, 404, recarga
 * en caliente) sale como `text/plain`, que no se ejecuta, y React no avisa
 * "Encountered a script tag while rendering React component".
 * `suppressHydrationWarning` acepta la diferencia de `type` al hidratar.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
