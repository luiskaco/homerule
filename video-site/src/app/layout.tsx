import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { HOMERULE_URL, REPO_URL, SITE_URL } from "@/lib/site";
import "./globals.css";

// next/font sirve las fuentes desde el propio sitio: el visitante no le pide nada a Google.
const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600"], variable: "--font-barlow-condensed" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-plex-mono", preload: false });

export const viewport: Viewport = { themeColor: "#f1f5f1" };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Layout");
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: { title, description, url: "/", siteName: "Homerule Video", locale: "es", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("Layout");
  // Al navegador solo van los textos de los dos botones; el resto ya viene en el HTML.
  const { Download, Copy } = await getMessages();

  return (
    <html lang="es" className={`${barlow.variable} ${barlowCondensed.variable} ${plexMono.variable}`}>
      <body>
        <NextIntlClientProvider messages={{ Download, Copy }}>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-clip focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
          >
            {t("skip")}
          </a>
          <header className="page-gutter py-4">
            <Link href="/" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-2xl font-semibold">
              Homerule Video
            </Link>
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
