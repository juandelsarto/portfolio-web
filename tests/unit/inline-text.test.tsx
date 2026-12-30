import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { InlineText } from "@/components/site/work/inline-text";

const render = (text: string) =>
  renderToStaticMarkup(
    <p>
      <InlineText>{text}</InlineText>
    </p>,
  );

describe("InlineText", () => {
  it("muestra el código entre backticks en <code>, sin los backticks", () => {
    const html = render("con `@media print`: una página por mes");
    expect(html).toBe(
      '<p>con <code class="font-mono text-[0.9em]">@media print</code>: una página por mes</p>',
    );
  });

  it("deja el texto sin backticks tal cual", () => {
    expect(render("Sin código.")).toBe("<p>Sin código.</p>");
  });

  it("no interpreta un backtick suelto", () => {
    expect(render("un ` suelto")).toBe("<p>un ` suelto</p>");
  });
});
