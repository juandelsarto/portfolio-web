import { useLocale, useTranslations } from "next-intl";

import { EmailCopy } from "@/components/site/email-copy";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";
import { hasVisibleWork } from "@/lib/work";

/**
 * Hero de la Home (Figma: Home v3 → Hero). Sin logo: el logo vive en el header.
 * Ocupa la primera pantalla (alto de la ventana menos el header: h-15 en
 * mobile, h-18 desde md), con el contenido centrado. Así se ve completo y
 * Trabajo arranca debajo, también en mobile.
 */
export function Hero() {
  const t = useTranslations();
  const showWork = hasVisibleWork(useLocale());
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="flex min-h-[calc(100svh-3.75rem)] flex-col justify-center gap-10 py-12 md:min-h-[calc(100svh-4.5rem)] md:gap-8 md:py-24"
    >
      <div className="flex min-w-0 flex-col gap-8 md:gap-7 xl:max-w-[52.5rem]">
        <p className="enter font-mono text-xs tracking-wide text-muted-foreground uppercase">
          {t("Site.location")}
        </p>

        <h1
          id="inicio-titulo"
          className="text-display-lg leading-heading font-bold tracking-display md:text-5xl md:leading-none lg:text-display-2xl"
        >
          <span className="block enter [--i:1]">{siteConfig.name}</span>{" "}
          {/* Dos líneas: nombre y rol. El rol no se parte ("y UI" no queda sola). */}
          <span className="block enter text-balance text-muted-foreground [--i:2] xl:whitespace-nowrap">
            {/* Si el rol corta en dos líneas, el "·" queda al final de la primera. */}
            {t("Site.role").replace(" · ", "\u00a0· ")}
          </span>
        </h1>

        <p className="max-w-[41.25rem] text-prose leading-lead text-foreground-secondary md:text-lead">
          {t("Hero.lead")} {t("Hero.proposal")}
        </p>

        {/* El párrafo de arriba no se anima: es el LCP. */}
        <div className="flex enter flex-wrap items-center gap-4 [--i:4]">
          {showWork && (
            <Button asChild>
              <Link href="/#trabajo">{t("Hero.ctaWork")}</Link>
            </Button>
          )}
          <Button variant="outline" asChild>
            <a href={siteConfig.cvUrl} download>
              {t("Cv.download")}
              <span className="sr-only">{t("Cv.pdfSr")}</span>
            </a>
          </Button>
          <EmailCopy />
        </div>
      </div>
    </section>
  );
}
