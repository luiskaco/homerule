// Lee el kit de video (video-kit/template) y lo deja en src/generated/kit.json
// para la vista previa y el ZIP (ADR-047). La plantilla es la única fuente: acá
// no se guarda ninguna copia en git.
//
// Los .gitkeep no se copian: solo sirven para que git guarde las carpetas
// vacías. En su lugar se anota la carpeta, y el ZIP la crea vacía.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const TEMPLATE_DIR = resolve(SITE_DIR, '..', 'video-kit', 'template');
const OUTPUT = join(SITE_DIR, 'src', 'generated', 'kit.json');
const PLACEHOLDER = '.gitkeep';

/** Sin estos archivos el kit no sirve: mejor romper el build que publicarlo incompleto. */
const REQUIRED = ['AGENTS.md', 'CLAUDE.md', 'docs/01_PRD.md', 'docs/02_TASKS.md', 'docs/03_DECISIONS.md', 'docs/04_CHANGELOG.md'];

export function readKit(root = TEMPLATE_DIR) {
  const files = [];
  const emptyDirs = [];

  function walk(dir, prefix) {
    const entries = readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1));
    for (const entry of entries) {
      const path = `${prefix}${entry.name}`;
      if (entry.isDirectory()) walk(join(dir, entry.name), `${path}/`);
      else if (entry.name !== PLACEHOLDER) files.push({ path, content: readFileSync(join(dir, entry.name), 'utf8') });
    }
    if (prefix && entries.every((entry) => entry.name === PLACEHOLDER)) emptyDirs.push(prefix.slice(0, -1));
  }

  walk(root, '');
  const missing = REQUIRED.filter((path) => !files.some((file) => file.path === path));
  if (missing.length) throw new Error(`Al kit de video le faltan archivos: ${missing.join(', ')}`);
  return { files, emptyDirs };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const kit = readKit();
  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, `${JSON.stringify(kit, null, 2)}\n`);
  console.log(`kit OK — ${kit.files.length} archivos y ${kit.emptyDirs.length} carpetas vacías.`);
}
