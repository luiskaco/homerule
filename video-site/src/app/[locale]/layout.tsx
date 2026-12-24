import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { HOMERULE_URL, REPO_URL, SITE_URL } from "@/lib/site";
import "../globals.css";

// next/font sirve las fuentes desde el propio sitio: el visitante no le pide nada a Google.
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600"], variable: "--font-barlow-condensed" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex-mono", preload: false });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#f1f5f1" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Layout" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}`])),
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: { title, description, url: `/${locale}`, siteName: "Homerule Video", locale, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations("Layout");
  // Al navegador solo van los textos de los dos botones; el resto ya viene en el HTML.
  const { Download, Copy } = await getMessages();

  return (
    <html lang={locale} className={`${barlow.variable} ${barlowCondensed.variable} ${plexMono.variable}`}>
      <body>
        <NextIntlClientProvider messages={{ Download, Copy }}>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-clip focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
          >
            {t("skip")}
          </a>
          <header className="page-gutter flex items-center justify-between gap-2 py-4">
            <Link href="/" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-2xl font-semibold">
              Homerule Video
            </Link>
            <LocaleSwitcher />
          </header>
          <main id="contenido">{children}</main>
          <footer className="mt-24 bg-ink text-paper sm:mt-32">
            <div className="page-gutter pb-10 pt-16 sm:pt-20">
              <p className="max-w-[18ch] text-balance font-display text-section font-semibold">{t("footerLine")}</p>
              <ul className="mt-12 flex flex-col gap-x-8 gap-y-1 border-t border-rule-strong pt-4 sm:flex-row">
                <li>
                  <a href={HOMERULE_URL} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2 focus-visible:outline-chroma">
                    {t("homerule")}
                  </a>
                </li>
                <li>
                  <a href={REPO_URL} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2 focus-visible:outline-chroma">
                    {t("source")}
                  </a>
                </li>
              </ul>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
