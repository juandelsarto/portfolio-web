import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { publishedPieces } from "./pieces";

test("el rol del Hero ocupa una sola línea desde tablet", async ({ page }) => {
  for (const width of [768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const name = await page.locator("#inicio h1 span").first().boundingBox();
    const role = await page.locator("#inicio h1 span").nth(1).boundingBox();
    expect(role!.height).toBeCloseTo(name!.height, 0);
  }
});

test("el Hero tiene los CTAs del copy v6", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#inicio");
  await expect(
    hero.getByRole("link", { name: "Descargar CV (PDF)" }),
  ).toBeVisible();
  await expect(
    hero.getByRole("button", { name: "Copiar email" }),
  ).toBeVisible();
  // En producción, "Ver trabajo" y la sección Trabajo existen solo si hay
  // piezas publicadas (nunca un estado vacío).
  const expected = publishedPieces.length > 0 ? 1 : 0;
  await expect(hero.getByRole("link", { name: /Ver trabajo/ })).toHaveCount(
    expected,
  );
  await expect(page.locator("#trabajo")).toHaveCount(expected);
});

test("Sobre mí tiene los cinco principios y las herramientas", async ({
  page,
}) => {
  await page.goto("/");
  const about = page.locator("#sobre-mi");
  await expect(about.getByRole("heading", { level: 2 })).toHaveText(/Sobre mí/);
  await expect(about.locator("ol > li")).toHaveCount(5);
  await expect(about.locator("dl dt")).toHaveText([
    "Diseño",
    "Frontend",
    "Calidad",
    "Tooling y entrega",
    "Con AI",
  ]);
});

for (const theme of ["light", "dark"] as const) {
  test(`la 404 se ve y no tiene errores de axe (tema ${theme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
    const res = await page.goto("/esta-pagina-no-existe");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Esta página no existe.",
    );
    await page.getByRole("link", { name: "Volver al inicio" }).click();
    await expect(page).toHaveURL("/es");
    await page.goto("/esta-pagina-no-existe");
    // Con el mouse encima: el hover del botón también tiene que cumplir AA.
    await page.getByRole("link", { name: "Volver al inicio" }).hover();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
}

test("Trayectoria despliega el detalle de cada puesto, también con teclado", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.locator("#trayectoria");
  const buttons = section.getByRole("button");
  await expect(buttons).toHaveCount(5);
  await expect(buttons.first()).toHaveAttribute("aria-expanded", "true");
  await expect(
    section.getByText(/portal de documentación interactivo/),
  ).toBeVisible();

  const around = section.getByRole("button", { name: /Around Media Services/ });
  await expect(around).toHaveAttribute("aria-expanded", "false");
  await expect(section.getByText(/catálogo de media/)).toBeHidden();
  await around.focus();
  await page.keyboard.press("Enter");
  await expect(around).toHaveAttribute("aria-expanded", "true");
  await expect(section.getByText(/catálogo de media/)).toBeVisible();
  await page.keyboard.press("Space");
  await expect(section.getByText(/catálogo de media/)).toBeHidden();

  await expect(section.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute(
    "href",
    "https://linkedin.com/in/juancruzdelsarto",
  );
});

test("los headings de Trayectoria nombran empresa y rol, no el resumen", async ({
  page,
}) => {
  await page.goto("/");
  const headings = page.locator("#trayectoria").getByRole("heading", {
    level: 3,
  });
  await expect(headings).toHaveCount(5);
  for (const text of await headings.allInnerTexts()) {
    // Empresa y rol: una línea corta, sin años ni resumen.
    expect(text.length).toBeLessThan(80);
    expect(text).not.toMatch(/\d{4}/);
  }
  // El resumen describe al botón.
  const button = page
    .locator("#trayectoria")
    .getByRole("button", { name: /Around Media Services/ });
  await expect(button).toHaveAccessibleDescription(/.+/);
});

test("Trabajo muestra filtros solo si hay más de un tipo de pieza", async ({
  page,
}) => {
  test.skip(publishedPieces.length === 0, "sin piezas publicadas");
  await page.goto("/");
  const types = new Set(publishedPieces.map((p) => p.type));
  await expect(
    page.locator("#trabajo").getByRole("group", { name: "Filtrar por tipo" }),
  ).toHaveCount(types.size > 1 ? 1 : 0);
});

test("un archivo que no existe muestra la 404 raíz con tema y fuentes", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  const res = await page.goto("/no-existe.png");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Esta página no existe.",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("link", { name: "Volver al inicio" }),
  ).toBeVisible();
});

for (const size of [
  { width: 375, height: 812 },
  { width: 1440, height: 900 },
]) {
  test(`el hero ocupa la primera pantalla y no tiene logo (${size.width} px)`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("/es");
    const hero = page.locator("#inicio");
    // Los únicos SVG del hero son los íconos del botón de copiar email.
    const svgs = await hero.locator("svg").count();
    expect(svgs).toBe(await hero.locator("button svg").count());
    await expect(hero.locator("img")).toHaveCount(0);
    const box = await hero.boundingBox();
    expect(box!.y + box!.height).toBeGreaterThanOrEqual(size.height - 1);
  });
}

test("volver de la 404 a la Home conserva el tema", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/es/no-existe");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL("/es");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
