import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  // Abre en español para todos, al revés que Homerule: los archivos que se
  // descargan están en español (ADR-047).
  defaultLocale: "es",
  localeDetection: false,
  localePrefix: "always",
});

export const LOCALE_LABELS: Record<(typeof routing.locales)[number], string> = {
  es: "Español",
  en: "English",
};
