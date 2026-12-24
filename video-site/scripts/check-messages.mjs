// Verifica que los textos estén completos en los dos idiomas: las mismas claves
// en es.json y en.json, y una descripción por cada archivo y carpeta del kit.
// next-intl no avisa en el build si falta una: mostraría la clave en la página.
//
// Corre en `predev`, `prebuild` y `pretest`, después de generar el kit.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = (path) => JSON.parse(readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8'));

const keysOf = (value, prefix = '') =>
  value !== null && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => keysOf(child, prefix ? `${prefix}.${key}` : key))
    : [prefix];

const locales = { es: read('../messages/es.json'), en: read('../messages/en.json') };
const kit = read('../src/generated/kit.json');
const problems = [];

const esKeys = new Set(keysOf(locales.es));
const enKeys = new Set(keysOf(locales.en));
for (const key of esKeys) if (!enKeys.has(key)) problems.push(`en.json → falta ${key}`);
for (const key of enKeys) if (!esKeys.has(key)) problems.push(`es.json → falta ${key}`);

// Misma regla que `messageKey` en src/lib/kit.ts: next-intl usa el punto como separador.
const messageKey = (path) => path.replace(/[^A-Za-z0-9_]/g, '_');
for (const path of [...kit.files.map((file) => file.path), ...kit.emptyDirs]) {
  if (!esKeys.has(`Contents.items.${messageKey(path)}`)) problems.push(`falta Contents.items.${messageKey(path)} (${path})`);
}

if (problems.length) {
  console.error(`Textos incompletos:\n${problems.map((problem) => `  - ${problem}`).join('\n')}`);
  process.exit(1);
}
console.log(`textos OK — ${esKeys.size} en cada idioma.`);
