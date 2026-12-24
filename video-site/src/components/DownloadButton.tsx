"use client";

import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import type { Kit } from "@/lib/kit";

type Status = "idle" | "working" | "done" | "error";

type Props = {
  kit: Kit;
  fileName: string;
  /** Enlace que acompaña al botón: va en su fila, para que el aviso no lo mueva. */
  children?: ReactNode;
};

export default function DownloadButton({ kit, fileName, children }: Props) {
  const t = useTranslations("Download");
  const [status, setStatus] = useState<Status>("idle");

  async function download() {
    if (status === "working") return;
    setStatus("working");
    try {
      // El armador del ZIP se carga recién al pedirlo: la página no lo necesita antes.
      const { buildKitZip, downloadZip } = await import("@/lib/zip");
      downloadZip(await buildKitZip(kit), fileName);
      setStatus("done");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
        <button
          type="button"
          onClick={download}
          // No se usa `disabled`: sacaría el foco del botón a quien navega con teclado.
          aria-disabled={status === "working"}
          className="inline-flex min-h-13 min-w-56 items-center justify-center whitespace-nowrap rounded-clip bg-chroma px-6 text-lg font-semibold text-ink transition-colors duration-150 ease-out hover:bg-chroma-hover active:bg-chroma-press aria-disabled:cursor-progress aria-disabled:bg-sunken"
        >
          {status === "working" ? t("working") : t("button")}
        </button>
        {children}
      </div>
      <p role="status" className="not-empty:mt-3">
        {status === "done" && (
          <>
            {t("done", { file: fileName })}{" "}
            <a href="#empezar" className="text-link">
              {t("next")}
            </a>
          </>
        )}
        {status === "error" && <span className="font-medium text-danger">{t("error")}</span>}
      </p>
    </div>
  );
}
