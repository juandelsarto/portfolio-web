/** Mismo estilo que `code` en el cuerpo MDX de la pieza. */
export const inlineCodeClass = "font-mono text-[0.9em]";

/**
 * Texto de la ficha (frontmatter) con código entre backticks, como en
 * Markdown: "con `@media print`" muestra `@media print` en mono. El resto va
 * tal cual, sin interpretar más Markdown.
 */
export function InlineText({ children }: { children: string }) {
  const parts = children.split(/`([^`]+)`/);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className={inlineCodeClass}>
        {part}
      </code>
    ) : (
      part
    ),
  );
}
