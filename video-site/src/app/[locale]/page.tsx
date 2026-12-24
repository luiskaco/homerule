import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import DownloadButton from "@/components/DownloadButton";
import { routing } from "@/i18n/routing";
import { STEPS, TOOLS } from "@/lib/content";
import { kit, messageKey, ZIP_NAME } from "@/lib/kit";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [hero, timeline, steps, contents, start, tools, copy] = await Promise.all([
    getTranslations("Hero"),
    getTranslations("Timeline"),
    getTranslations("Steps"),
    getTranslations("Contents"),
    getTranslations("Start"),
    getTranslations("Tools"),
    getTranslations("Copy"),
  ]);
  const prompt = start("prompt");

  return (
    <>
      <section className="page-gutter pt-8 sm:pt-12">
        <h1 className="max-w-[21ch] text-hero">{hero("title")}</h1>
        <p className="mt-6 max-w-[60ch] text-xl leading-normal">{hero("lead")}</p>
        <div className="mt-8 flex flex-wrap items-start gap-x-7 gap-y-2">
          <DownloadButton kit={kit} fileName={ZIP_NAME} />
          <a href="#contenido-del-kit" className="text-link inline-flex min-h-13 items-center text-lg">
            {hero("seeContents")}
          </a>
        </div>
        <p className="mt-3 max-w-[60ch] text-ink-soft">
          {hero("note", { files: kit.files.length, folders: kit.emptyDirs.length })}
        </p>
      </section>

      <section className="page-gutter mt-12 sm:mt-16" aria-labelledby="quien-hace-que">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 id="quien-hace-que" className="text-3xl">
            {timeline("title")}
          </h2>
          <p className="flex gap-6" aria-hidden="true">
            <span className="inline-flex items-center gap-2">
              <span className="size-4 rounded-[2px] bg-chroma" />
              {timeline("you")}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="size-4 rounded-[2px] bg-ink" />
              {timeline("ai")}
            </span>
          </p>
        </div>
        <div className="relative mt-6">
          <ol className="timeline">
            {STEPS.map(({ id, you }, index) => (
              <li key={id} className="timeline__step">
                <span className="timeline__name font-display text-xl font-semibold leading-tight">
                  <span className="mr-1.5 tabular-nums text-leaf">{index + 1}</span>
                  {steps(`items.${id}.name`)}
                </span>
                {you ? (
                  <span className="timeline__clip timeline__clip--you">
                    <span className="sr-only">{timeline("you")}: </span>
                    {steps(`items.${id}.you`)}
                  </span>
                ) : (
                  <span className="timeline__gap" aria-hidden="true" />
                )}
                <span className="timeline__clip timeline__clip--ai">
                  <span className="sr-only">{timeline("ai")}: </span>
                  {steps(`items.${id}.ai`)}
                </span>
              </li>
            ))}
          </ol>
          <span className="timeline__playhead" aria-hidden="true" />
        </div>
      </section>

      <section className="page-gutter mt-24 sm:mt-32" aria-labelledby="pasos">
        <h2 id="pasos" className="text-section">
          {steps("title")}
        </h2>
        <p className="mt-4 max-w-[62ch] text-lg">{steps("lead")}</p>
        <ol className="mt-10 border-b border-rule">
          {STEPS.map(({ id, path }, index) => (
            <li
              key={id}
              className="grid gap-x-10 gap-y-1 border-t border-rule py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)_minmax(0,1.5fr)] md:items-baseline"
            >
              <h3 className="text-2xl">
                <span className="mr-2 tabular-nums text-leaf">{index + 1}</span>
                {steps(`items.${id}.name`)}
              </h3>
              <p>{steps(`items.${id}.detail`)}</p>
              <p className="mt-1 text-base text-ink-soft md:mt-0">
                {steps("savedIn")} <code className="font-mono text-sm wrap-anywhere text-ink">{path}</code>
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-gutter mt-24 sm:mt-32" aria-labelledby="contenido-del-kit">
        <h2 id="contenido-del-kit" className="text-section">
          {contents("title")}
        </h2>
        <p className="mt-4 max-w-[62ch] text-lg">{contents("lead")}</p>
        <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
          <div>
            <h3 className="text-2xl">{contents("filesTitle")}</h3>
            <ul className="mt-4 border-b border-rule">
              {kit.files.map(({ path, content }) => (
                <li key={path} className="border-t border-rule">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-start gap-4 py-3 hover:bg-sunken [&::-webkit-details-marker]:hidden">
                      <span aria-hidden="true" className="mt-0.5 w-5 shrink-0 text-center font-mono text-lg leading-6 text-leaf">
                        <span className="group-open:hidden">+</span>
                        <span className="hidden group-open:inline">−</span>
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-base wrap-anywhere">{path}</span>
                        <span className="block text-ink-soft">{contents(`items.${messageKey(path)}`)}</span>
                      </span>
                    </summary>
                    <pre
                      // Se puede enfocar para recorrerlo con el teclado.
                      tabIndex={0}
                      role="region"
                      aria-label={path}
                      lang="es"
                      className="mb-4 max-h-[28rem] overflow-auto whitespace-pre-wrap rounded-clip bg-sunken p-4 font-mono text-[0.8125rem] leading-relaxed wrap-anywhere"
                    >
                      {content}
                    </pre>
                  </details>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl">{contents("foldersTitle")}</h3>
            <p className="mt-2 text-ink-soft">{contents("foldersLead")}</p>
            <dl className="mt-5 grid gap-5">
              {kit.emptyDirs.map((dir) => (
                <div key={dir}>
                  <dt className="font-mono text-base wrap-anywhere">{dir}/</dt>
                  <dd>{contents(`items.${messageKey(dir)}`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mt-24 bg-sunken py-16 sm:mt-32 sm:py-24" aria-labelledby="empezar">
        <div className="page-gutter grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 id="empezar" className="text-section">
              {start("title")}
            </h2>
            <ol className="mt-8 grid gap-7">
              {(["unzip", "open"] as const).map((step, index) => (
                <li key={step}>
                  <h3 className="text-2xl">
                    <span className="mr-2 tabular-nums text-leaf">{index + 1}</span>
                    {start(`${step}Title`)}
                  </h3>
                  <p className="mt-1 max-w-[52ch]">{start(step)}</p>
                  {step === "unzip" && (
                    <div className="mt-4">
                      <DownloadButton kit={kit} fileName={ZIP_NAME} />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:pt-[calc(var(--text-section)+2rem)]">
            <h3 className="text-2xl">
              <span className="mr-2 tabular-nums text-leaf">3</span>
              {start("promptTitle")}
            </h3>
            <blockquote className="mt-4 rounded-clip bg-paper p-5 text-lg sm:p-7">{prompt}</blockquote>
            <div className="mt-4">
              <CopyButton text={prompt} label={copy("copyPrompt")} />
            </div>
            <p className="mt-5 max-w-[52ch] text-ink-soft">{start("promptAfter")}</p>
          </div>
        </div>
      </section>

      <section className="page-gutter mt-24 sm:mt-32" aria-labelledby="herramientas">
        <h2 id="herramientas" className="text-section">
          {tools("title")}
        </h2>
        <p className="mt-4 max-w-[62ch] text-lg">{tools("lead")}</p>
        <ul className="mt-10 border-b border-rule">
          {TOOLS.map(({ id, name, publisher, command, source }) => (
            <li key={id} className="grid gap-x-12 gap-y-5 border-t border-rule py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              <div>
                <h3 className="text-3xl">{name}</h3>
                <p className="mt-1">{tools(`items.${id}.purpose`)}</p>
                <p className="text-ink-soft">{tools("publisher", { name: publisher })}</p>
              </div>
              <div>
                <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold">{tools("cost")}</dt>
                    <dd>{tools(`items.${id}.cost`)}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">{tools("data")}</dt>
                    <dd>{tools(`items.${id}.data`)}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <code className="rounded-clip bg-sunken px-3 py-2.5 font-mono text-sm wrap-anywhere">{command}</code>
                  <CopyButton text={command} label={copy("copyCommand", { name })} />
                </div>
                <a href={source} className="text-link mt-2 inline-flex min-h-11 items-center">
                  {tools("source")}
                  <span className="sr-only">: {name}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[62ch] text-ink-soft">{tools("checked")}</p>
      </section>
    </>
  );
}
