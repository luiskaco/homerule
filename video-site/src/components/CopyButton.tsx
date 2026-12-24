"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "error";

/** `label` dice qué se copia: en la página hay varios botones iguales. */
export default function CopyButton({ text, label }: { text: string; label: string }) {
  const t = useTranslations("Copy");
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="inline-flex min-h-11 min-w-28 items-center justify-center whitespace-nowrap rounded-clip border border-rule-strong px-4 text-base font-semibold transition-colors duration-150 ease-out hover:bg-sunken active:bg-rule"
      >
        {status === "copied" ? t("copied") : t("copy")}
      </button>
      <span role="status" className={status === "error" ? "text-base font-medium text-danger" : "sr-only"}>
        {status === "copied" && t("copied")}
        {status === "error" && t("error")}
      </span>
    </div>
  );
}
