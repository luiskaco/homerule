#!/usr/bin/env node
// Regenera `.gemini/GEMINI.md` (el núcleo de Antigravity) desde `core/CORE.md` (ADR-044).
// `GEMINI.md` es un derivado: lo único propio de Antigravity está en
// `buildGeminiMd()` de `scripts/lib/global-kit.mjs`. El kit y el sitio lo arman
// directo desde `CORE.md`; este archivo del repo sigue existiendo para quien lo
// lea desde acá (la tabla de tokens, una sesión de Antigravity en este repo).
//
// Uso:
//   node scripts/sync-gemini-core.mjs            # lo regenera
//   node scripts/sync-gemini-core.mjs --check    # sale con 1 si quedó atrás de CORE.md
import { existsSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildGeminiCore, readCore } from "./lib/global-kit.mjs";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = join(REPO, ".gemini", "GEMINI.md");

const expected = buildGeminiCore(REPO);
// Se compara sin el bloque de codebase-memory ni el final de línea de Windows.
const current = existsSync(TARGET) ? readCore(REPO, ".gemini", "GEMINI.md").trimEnd() + "\n" : null;

if (current === expected) {
  console.log("`.gemini/GEMINI.md` está al día con `core/CORE.md`.");
  process.exit(0);
}

if (process.argv.includes("--check")) {
  const a = (current ?? "").split("\n");
  const b = expected.split("\n");
  const line = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => i).find((i) => a[i] !== b[i]) ?? 0;
  console.error("`.gemini/GEMINI.md` quedó atrás de `core/CORE.md`. Regenerarlo: node scripts/sync-gemini-core.mjs");
  console.error(`  primera diferencia en la línea ${line + 1}:`);
  console.error(`  en el archivo: ${a[line] ?? "(no existe)"}`);
  console.error(`  esperado:      ${b[line] ?? "(no existe)"}`);
  process.exit(1);
}

writeFileSync(TARGET, expected);
console.log("`.gemini/GEMINI.md` regenerado desde `core/CORE.md`.");
