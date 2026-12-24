import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <section className="page-gutter pt-8 sm:pt-12">
      <h1 className="max-w-[21ch] text-section">{t("title")}</h1>
      <p className="mt-6">
        <Link href="/" className="text-link inline-flex min-h-11 items-center text-lg">
          {t("home")}
        </Link>
      </p>
    </section>
  );
}
