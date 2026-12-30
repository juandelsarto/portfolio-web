import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { cn, FONT_SIZES } from "@/lib/utils";

const root = process.cwd();
const css = readFileSync(path.join(root, "src/styles/globals.css"), "utf8");

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const full = path.join(dir, d.name);
    if (d.isDirectory()) return tsxFiles(full);
    return d.name.endsWith(".tsx") ? [full] : [];
  });
}

describe("escala tipográfica", () => {
  it("FONT_SIZES coincide con los --text-* de globals.css", () => {
    const inCss = [...css.matchAll(/--text-([a-z0-9-]+):/g)].map((m) => m[1]);
    expect(inCss).toEqual([...FONT_SIZES]);
  });

  it("cn conserva el tamaño propio junto a un color", () => {
    expect(cn("text-label", "text-brand")).toBe("text-label text-brand");
    expect(cn("text-label", "text-body-sm")).toBe("text-body-sm");
  });

  it("los componentes no usan tamaños de texto sueltos en rem o px", () => {
    const offenders = tsxFiles(path.join(root, "src")).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/text-\[[\d.]+(rem|px)\]/g)].map(
        (m) => `${path.relative(root, file)}: ${m[0]}`,
      ),
    );
    expect(offenders).toEqual([]);
  });
});
