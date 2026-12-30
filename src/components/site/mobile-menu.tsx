"use client";

import { useEffect, useId, useRef, useState } from "react";

import { CloseIcon, MenuIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

interface Section {
  id: string;
  label: string;
}

/**
 * Menú del header en mobile (debajo de md): un botón con ícono de hamburguesa
 * (nombre accesible "Menú"; abierto muestra una cruz) que despliega las
 * secciones de la Home debajo del header (patrón disclosure, aria-expanded).
 * Se cierra al elegir una sección, con Escape (el foco vuelve al botón), al
 * tocar fuera y al pasar a md, donde ya se ve la navegación del header.
 */
export function MobileMenu({
  sections,
  navLabel,
  menuLabel,
}: {
  sections: Section[];
  navLabel: string;
  menuLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    function onPointer(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function onResize() {
      if (desktop.matches) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <div ref={root} className="md:hidden">
      {/* Mismo formato que el selector de tema, que va al lado. */}
      <Button
        ref={button}
        variant="outline"
        size="icon"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls={panelId}
        className="rounded-full aria-expanded:bg-accent"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </Button>
      {/* Debajo del header: el <header> es sticky, así que es la referencia. */}
      <nav
        id={panelId}
        aria-label={navLabel}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-background"
      >
        <ul className="flex flex-col px-4 py-2">
          {sections.map(({ id, label }) => (
            <li key={id} className="border-b border-border last:border-b-0">
              <Link
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                className="flex rounded-sm py-4 font-display text-xl font-semibold underline-offset-4 hover:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
