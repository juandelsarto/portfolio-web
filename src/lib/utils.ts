import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Escala tipográfica propia (globals.css, `@theme inline`). tailwind-merge no
 * la conoce: sin esto, `text-label` y `text-brand` se tomarían como dos
 * colores y `cn` borraría el tamaño.
 */
export const FONT_SIZES = [
  "label",
  "caption",
  "body-sm",
  "body-lg",
  "prose",
  "lead",
  "title-sm",
  "display-xs",
  "display-sm",
  "display-md",
  "display-lg",
  "display-xl",
  "display-2xl",
] as const;

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: [...FONT_SIZES] }],
      leading: [{ leading: ["heading", "lead", "reading"] }],
      tracking: [{ tracking: ["display"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
