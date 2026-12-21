/**
 * Video corto de una pieza, para "Cómo funciona" (MDX: `<Video />`).
 *
 * `src` es la ruta sin extensión en /public: al lado tienen que estar
 * `.mp4` (H.264, el que más navegadores reproducen), `.webm`, `-poster.webp`
 * y `.es.vtt` (subtítulos). No se reproduce solo ni en bucle, así respeta
 * `prefers-reduced-motion` sin lógica aparte, y `preload="none"` evita bajar
 * el video hasta que se pide.
 */
export function PieceVideo({
  src,
  title,
  caption,
  width,
  height,
}: {
  src: string;
  /** Nombre accesible del video. */
  title: string;
  /** Línea opcional debajo del video. */
  caption?: string;
  /**
   * Tamaño del video en píxeles: fija la proporción antes de cargarlo. En el
   * MDX va como texto (width="1282"): next-mdx-remote bloquea las expresiones
   * JS como width={1282} y la prop llegaría vacía.
   */
  width: string | number;
  height: string | number;
}) {
  return (
    <figure className="mt-6">
      <video
        controls
        playsInline
        preload="none"
        poster={`${src}-poster.webp`}
        aria-label={title}
        width={Number(width)}
        height={Number(height)}
        className="h-auto w-full rounded-sm border border-border bg-muted"
      >
        <source src={`${src}.mp4`} type="video/mp4" />
        <source src={`${src}.webm`} type="video/webm" />
        <track
          kind="captions"
          src={`${src}.es.vtt`}
          srcLang="es"
          label="Español"
          default
        />
      </video>
      {caption ? (
        <figcaption className="mt-2 text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
