import { cn } from "@/lib/utils";

interface HomeSectionProps {
  id: string;
  /** Número de la sección en la Home ("01", "02", "03"). */
  number: string;
  label: string;
  /** Línea breve bajo la etiqueta (Figma: "De 2 a 4, cada una con…"). */
  description?: string;
  /**
   * Banda tonal a todo el ancho que corta el ritmo de la Home sin salirse del
   * tema: gris claro en tema claro y un navy apenas más claro en tema oscuro.
   */
  band?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Sección numerada de la Home (Figma: "01 Trabajo", "03 Sobre mí"…): etiqueta
 * "03 — Sobre mí" a la izquierda, fija mientras se recorre la sección en
 * desktop, y el contenido a la derecha. En mobile la etiqueta va arriba.
 * El número va grande en el color de acento, para que cada sección tenga un
 * punto de entrada propio; la etiqueta y el contenido aparecen con el scroll.
 */
export function HomeSection({
  id,
  number,
  label,
  description,
  band = false,
  className,
  children,
}: HomeSectionProps) {
  const titleId = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      // Banda tonal dentro de cada tema, con bordes arriba y abajo: en claro la
      // superficie sutil (neutral-50: acento 4.68:1, secundario 5.49:1); en
      // oscuro neutral-950 (con neutral-900 el acento quedaba en 4.27:1; así
      // da 4.77:1).
      className={cn(
        "flex flex-col gap-6 py-12 md:py-20 lg:flex-row lg:gap-16",
        band
          ? "border-y border-border full-bleed [--band-bg:var(--color-bg-subtle)] dark:[--band-bg:var(--neutral-950)]"
          : "border-t border-border",
        className,
      )}
    >
      <div className="lg:w-60 lg:shrink-0">
        <div className="flex reveal flex-col gap-3 lg:sticky lg:top-24">
          <span
            aria-hidden="true"
            className="font-display text-display-md leading-none font-bold tracking-display text-brand md:text-display-lg"
          >
            {number}
          </span>
          <h2
            id={titleId}
            className="font-mono text-xs font-medium tracking-wide uppercase"
          >
            {label}
          </h2>
          {description && (
            <p className="text-caption leading-normal text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </section>
  );
}
