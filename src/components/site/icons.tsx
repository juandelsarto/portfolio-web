// Íconos del sitio. Siempre decorativos (el control que los usa tiene nombre
// accesible) y en currentColor, para heredar el color del token del texto.

type IconProps = { className?: string };

const base = {
  "aria-hidden": true,
  focusable: false,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function CopyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth="1.25" className={className} {...base}>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 3.5V3a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth="1.5" className={className} {...base}>
      <path d="m3 8.5 3.25 3.25L13 5" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth="1.5" className={className} {...base}>
      <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" strokeWidth="1.5" className={className} {...base}>
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}
