import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";

const item =
  "inline-flex items-center rounded-full px-5 py-3 text-sm font-medium focus-visible:outline-offset-0";

/**
 * Barra flotante de mobile (Nav/Mobile en Figma), abajo a la derecha y al
 * ancho de su contenido: CV y Contacto, las dos acciones. Las secciones de la
 * Home (Trabajo incluido) están en el menú del header, así que no se repiten.
 */
export function MobileNav() {
  const t = useTranslations();
  return (
    <nav
      aria-label={t("MobileNav.label")}
      className="fixed right-4 bottom-4 z-40 md:hidden"
    >
      <ul className="flex items-center gap-1 rounded-full bg-inverse px-1.5 py-1.5 text-inverse-foreground shadow-lg ring-1 ring-inverse-border">
        <li>
          <a href={siteConfig.cvUrl} download className={item}>
            {t("Cv.short")}
            <span className="sr-only">{t("Cv.shortSr")}</span>
          </a>
        </li>
        <li>
          <Link
            href="/#contacto"
            className={`${item} bg-primary text-primary-foreground`}
          >
            {t("Nav.contact")}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
