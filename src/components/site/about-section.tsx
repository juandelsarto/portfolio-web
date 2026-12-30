import { useTranslations } from "next-intl";

import { HomeSection } from "@/components/site/home-section";

interface Principle {
  title: string;
  body: string;
  practice: string;
}
interface ToolGroup {
  area: string;
  items: string[];
}

const subLabel =
  "font-mono text-xs font-medium tracking-wide text-brand uppercase";
const row =
  "reveal grid gap-2 border-b border-border py-4 md:grid-cols-[17.5rem_1fr] md:gap-8";
const rowTitle = "font-display text-lg font-semibold";

/** 03 Sobre mí: bio, Cómo trabajo (cinco principios) y herramientas. */
export function AboutSection() {
  const t = useTranslations("About");
  const nav = useTranslations("Nav");
  const bio = t.raw("bio") as string[];
  const areas = t.raw("areas") as string[];
  const principles = t.raw("principles") as Principle[];
  const tools = t.raw("tools") as ToolGroup[];

  return (
    <HomeSection id="sobre-mi" number="03" label={nav("about")}>
      <div className="flex flex-col gap-12">
        <div className="flex max-w-[43rem] flex-col gap-5 text-base leading-reading text-foreground-secondary md:text-lg">
          {bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
            {areas.join(" · ")}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className={subLabel}>{t("howTitle")}</h3>
          <ol className="border-t border-border">
            {principles.map((p, i) => (
              <li key={p.title} className={row}>
                <p className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="w-10 shrink-0 font-display text-display-xs leading-none font-bold text-brand"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={rowTitle}>{p.title}</span>
                </p>
                <p className="text-body-sm leading-normal text-muted-foreground">
                  {p.body} <em>{t("practiceLabel")}</em> {p.practice}
                </p>
              </li>
            ))}
          </ol>
          {/* Disclaimer sobre el uso de AI: recuadro tipo nota, no un renglón más.
              Borde completo en acento (como los tags), sin barra lateral. */}
          <aside
            role="note"
            className="mt-4 flex reveal items-start rounded-sm border border-brand bg-muted p-6 md:p-10"
          >
            <div className="flex flex-col gap-1">
              <p className="font-display text-2xl leading-heading font-semibold text-balance md:text-display-sm">
                {t("closing")}
              </p>
            </div>
          </aside>

          <h3 className={`${subLabel} pt-10`}>{t("toolsTitle")}</h3>
          <dl className="border-t border-border">
            {tools.map((tool) => (
              <div key={tool.area} className={row}>
                <dt className={rowTitle}>{tool.area}</dt>
                <dd className="text-body-sm leading-normal text-muted-foreground">
                  {tool.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </HomeSection>
  );
}
