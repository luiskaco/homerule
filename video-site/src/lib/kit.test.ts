import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { readKit, TEMPLATE_DIR } from "../../scripts/generate-kit.mjs";
import { STEPS, TOOLS } from "./content";
import { kit } from "./kit";
import { buildKitZip } from "./zip";

/** Recorre la plantilla sin usar el generador, para no comparar el código consigo mismo. */
const onDisk = (readdirSync(TEMPLATE_DIR, { recursive: true }) as string[]).map((path) => path.replaceAll("\\", "/"));
const isDir = (path: string) => statSync(join(TEMPLATE_DIR, path)).isDirectory();
const agents = readFileSync(join(TEMPLATE_DIR, "AGENTS.md"), "utf8");

describe("ZIP del kit", () => {
  it("trae los mismos archivos que la plantilla, con el mismo contenido (RF-02)", async () => {
    const zip = await JSZip.loadAsync(await buildKitZip(readKit()));
    const expected = onDisk.filter((path) => !isDir(path) && !path.endsWith(".gitkeep")).sort();
    const actual = Object.values(zip.files).filter((entry) => !entry.dir).map((entry) => entry.name).sort();
    expect(actual).toEqual(expected);
    for (const path of expected) {
      expect(await zip.file(path)!.async("string")).toBe(readFileSync(join(TEMPLATE_DIR, path), "utf8"));
    }
  });

  it("trae todas las carpetas, incluidas las vacías (RF-02)", async () => {
    const zip = await JSZip.loadAsync(await buildKitZip(readKit()));
    const expected = onDisk.filter(isDir).sort();
    const actual = Object.values(zip.files).filter((entry) => entry.dir).map((entry) => entry.name.replace(/\/$/, "")).sort();
    expect(actual).toEqual(expected);
  });

  it("el sitio usa la plantilla tal como está hoy (RNF-01)", () => {
    expect(kit).toEqual(readKit());
  });

  it("no lleva datos personales ni rutas de una computadora", () => {
    for (const { path, content } of readKit().files) {
      expect(content, path).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
      expect(content, path).not.toMatch(/[A-Z]:\\|\/Users\/|\/home\//);
      expect(content, path).not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
    }
  });
});

describe("textos del sitio contra el kit", () => {
  it("los comandos de las herramientas son los del kit (RF-05)", () => {
    for (const { command, publisher } of TOOLS) {
      expect(agents).toContain(`\`${command}\``);
      expect(agents).toContain(`| ${publisher} |`);
    }
  });

  it("los pasos son los del kit, en el mismo orden (RF-01)", () => {
    const messages = JSON.parse(readFileSync(new URL("../../messages/es.json", import.meta.url), "utf8"));
    const inKit = [...agents.matchAll(/^\d\. \*\*([^*.]+)\.?\*\*/gm)].map((match) => match[1]);
    expect(STEPS.map(({ id }) => messages.Steps.items[id].name)).toEqual(inKit);
  });
});
