import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LOCALE_LABELS, routing } from "@/i18n/routing";

export default function LocaleSwitcher() {
  const t = useTranslations("Layout");
  const current = useLocale();

  return (
    <nav className="shrink-0" aria-label={t("languageLabel")}>
      <ul className="-me-2 flex sm:-me-3">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href="/"
              locale={locale}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "true" : undefined}
              className="inline-flex min-h-11 items-center px-2 text-base sm:px-3 font-medium text-ink-soft underline-offset-8 hover:text-ink hover:underline aria-[current]:text-ink aria-[current]:underline aria-[current]:decoration-chroma aria-[current]:decoration-[3px]"
            >
              {LOCALE_LABELS[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
