import { expect, test } from "@playwright/test";

import { publishedPieces } from "./pieces";

// WCAG 2.2 · 1.4.10 Reflow: el contenido se lee sin scroll horizontal desde
// 320 px. Además, la navegación correcta en cada tamaño.
const widths = [320, 375, 768, 1024, 1440];
const pages = [
  "/es",
  "/es/no-existe",
  ...publishedPieces.map((p) => `/es/work/${p.slug}`),
];

for (const width of widths) {
  test(`sin scroll horizontal a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of pages) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, `${path} a ${width} px`).toBeLessThanOrEqual(0);
    }
  });
}

test("en mobile se ve la barra flotante y no la navegación del header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es");
  const bar = page.getByRole("navigation", { name: "Navegación rápida" });
  await expect(bar).toBeVisible();
  // Solo las acciones: las secciones (Trabajo incluido) van en el menú.
  await expect(bar.getByRole("link")).toHaveText([/^CV ↓/, /^Contacto$/]);
  await expect(
    page.getByRole("navigation", { name: "Secciones" }),
  ).toBeHidden();
});

test("en desktop se ve la navegación del header y no la barra flotante", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  await expect(
    page.getByRole("navigation", { name: "Secciones" }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Navegación rápida" }),
  ).toBeHidden();
});

test("el contenido no queda tapado por la barra flotante al final de la página", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es");
  // Sin scroll suave: medir con la página ya al final.
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          window.scrollY + window.innerHeight >= document.body.scrollHeight - 1,
      ),
    )
    .toBe(true);
  const bar = await page
    .getByRole("navigation", { name: "Navegación rápida" })
    .boundingBox();
  const last = await page.locator("#contacto p").last().boundingBox();
  expect(last!.y + last!.height).toBeLessThanOrEqual(bar!.y);
});

test("todo control se puede alcanzar con Tab y muestra el foco", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  const seen = new Set<string>();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      // El anillo puede estar en el control o en su ::after, cuando este cubre
      // la fila entera (filas de Trayectoria).
      const visible = (s: CSSStyleDeclaration) =>
        s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2;
      return {
        key: `${el.tagName}:${el.textContent?.trim().slice(0, 30)}:${el.getAttribute("href") ?? ""}`,
        outline:
          visible(getComputedStyle(el)) ||
          visible(getComputedStyle(el, "::after")),
      };
    });
    if (!info) continue;
    expect(info.outline, `foco visible en ${info.key}`).toBe(true);
    seen.add(info.key);
  }
  expect(seen.size).toBeGreaterThan(10);
});

test("en mobile la página de pieza muestra la captura y el link a la demo, no el iframe", async ({
  page,
}) => {
  const piece = publishedPieces[0]!;
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`/es/work/${piece.slug}`);
  const demo = page.getByRole("main").getByRole("link", {
    name: /^Abrir demo/,
  });
  // El link de la ficha y el botón bajo la captura: el botón es el último.
  await expect(demo.last()).toBeVisible();
  await expect(demo.last()).toHaveAttribute("href", piece.demoUrl!);
  await expect(page.locator("figure iframe")).toBeHidden();
});

test("en desktop la página de pieza embebe la demo", async ({ page }) => {
  const piece = publishedPieces[0]!;
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/es/work/${piece.slug}`);
  await expect(page.locator("figure iframe")).toBeVisible();
});

test("el CV se puede bajar", async ({ request }) => {
  const res = await request.get("/cv/juan-cruz-del-sarto-cv.pdf");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
});

test("en mobile el botón Menú despliega las secciones y se cierra con Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es");
  const menu = page.getByRole("button", { name: "Menú" });
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  const nav = page
    .getByRole("banner")
    .getByRole("navigation", { name: "Secciones" });
  await expect(nav.getByRole("link", { name: "Trayectoria" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Sobre mí" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
  await expect(nav).toBeHidden();
});

test("en mobile elegir una sección del menú lo cierra y lleva a la sección", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/es");
  const menu = page.getByRole("button", { name: "Menú" });
  await menu.click();
  await page
    .getByRole("banner")
    .getByRole("link", { name: "Sobre mí" })
    .click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#sobre-mi$/);
  await expect(page.locator("#sobre-mi")).toBeInViewport();
});

test("en desktop no hay botón Menú", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/es");
  await expect(page.getByRole("button", { name: "Menú" })).toBeHidden();
});
