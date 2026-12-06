#!/usr/bin/env node
// Copia la plantilla del kit de video (video-kit/template) a una carpeta de
// proyecto (ADR-043). Nunca pisa un archivo que ya existe: lo saltea y lo avisa.
// Los .gitkeep no se copian; solo sirven para que git guarde las carpetas vacías.
//
// Uso: node scripts/new-video-project.mjs <carpeta-del-proyecto>

import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const TEMPLATE_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'video-kit', 'template');
const PLACEHOLDER = '.gitkeep';

function copyTree(fromDir, toDir, report) {
  mkdirSync(toDir, { recursive: true });
  for (const entry of readdirSync(fromDir, { withFileTypes: true })) {
    const from = join(fromDir, entry.name);
    const to = join(toDir, entry.name);
    if (entry.isDirectory()) {
      copyTree(from, to, report);
    } else if (entry.name !== PLACEHOLDER) {
      if (existsSync(to)) {
        report.skipped.push(to);
      } else {
        copyFileSync(from, to);
        report.created.push(to);
      }
    }
  }
}

const target = process.argv[2];
if (!target) {
  console.error('Uso: node scripts/new-video-project.mjs <carpeta-del-proyecto>');
  process.exit(1);
}

const targetDir = resolve(target);
const report = { created: [], skipped: [] };
copyTree(TEMPLATE_DIR, targetDir, report);

const show = (path) => relative(targetDir, path);
console.log(`Kit de video en ${targetDir}`);
console.log(`  creados: ${report.created.length}`);
for (const path of report.skipped) console.log(`  ya existía, no se tocó: ${show(path)}`);
console.log('Siguiente paso: completar docs/01_PRD.md y lo propio del proyecto en AGENTS.md.');
