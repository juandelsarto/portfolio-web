"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Demo embebida de la página de pieza (desde md). Mientras el iframe carga se
 * ve la captura, y el iframe aparece recién cuando terminó: así no queda un
 * rectángulo blanco o vacío, que en tema oscuro choca.
 *
 * El `src` se pone después de hidratar para que `onLoad` no se pierda si el
 * iframe termina de cargar antes que React. Sin JavaScript queda la captura
 * y el link "Abrir demo" de la ficha.
 */
export function DemoFrame({
  src,
  title,
  cover,
  className,
}: {
  src: string;
  title: string;
  cover?: string;
  className?: string;
}) {
  const [frameSrc, setFrameSrc] = useState<string>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Diferido como el resto de los efectos del sitio: no setState síncrono.
    const timer = setTimeout(() => setFrameSrc(src), 0);
    return () => clearTimeout(timer);
  }, [src]);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-sm border border-border bg-muted",
        className,
      )}
    >
      {cover && (
        <Image
          src={cover}
          alt=""
          fill
          sizes="(min-width: 1440px) 1312px, 100vw"
          className="object-cover object-top"
        />
      )}
      <iframe
        src={frameSrc}
        title={title}
        loading="lazy"
        // La recepción de Boarding RSVP escanea QR con la cámara: sin esto,
        // el navegador no se la deja usar dentro del iframe.
        allow="camera"
        onLoad={() => frameSrc && setLoaded(true)}
        className={cn(
          "absolute inset-0 size-full bg-background transition-opacity duration-300 ease-out motion-reduce:transition-none",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}
