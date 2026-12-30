"use client";

import { useLayoutEffect } from "react";

import { applyInitialTheme } from "@/lib/theme";

/**
 * Aplica el tema guardado (o el del sistema) antes de pintar cuando el
 * documento se arma en el cliente y el script de <head> no corrió (404 raíz,
 * volver de la 404 a la Home). Ver applyInitialTheme.
 */
export function ThemeInit() {
  useLayoutEffect(applyInitialTheme, []);
  return null;
}
