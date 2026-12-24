// Verifica que cada archivo y carpeta del kit tenga su descripción en es.json.
// next-intl no avisa en el build si falta una: mostraría la clave en la página.
//
// Corre en `predev`, `prebuild` y `pretest`, después de generar el kit.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = (path) => JSON.parse(readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8'));

const items = read('../messages/es.json').Contents.items;
const kit = read('../src/generated/kit.json');
const paths = [...kit.files.map((file) => file.path), ...kit.emptyDirs];

// Misma regla que `messageKey` en src/lib/kit.ts: next-intl usa el punto como separador.
const messageKey = (path) => path.replace(/[^A-Za-z0-9_]/g, '_');
const missing = paths.filter((path) => !items[messageKey(path)]);

if (missing.length) {
  console.error(`Textos incompletos en messages/es.json:\n${missing.map((path) => `  - Contents.items.${messageKey(path)} (${path})`).join('\n')}`);
  process.exit(1);
}
console.log(`textos OK — ${paths.length} archivos y carpetas descritos.`);
