# AGENTS.md — Homerule (repo makeRuleIA)

Instrucciones del repo para cualquier agente de código (estándar
[AGENTS.md](https://agents.md)). Este repo es la **fuente** desde la que se
generan los kits de reglas para Claude Code, Antigravity y Codex, más el sitio
(`site/`) que entrega el kit global y el arranque de un proyecto (ADR-039).

Este archivo cubre **solo lo propio del repo**. Las reglas globales (modo de
comunicación, planificar antes de actuar, stack, naming, `/docs`,
auto-revisión) viven en el núcleo de cada tool y no se duplican acá:

- Claude Code → `core/CORE.md` (importado desde `CLAUDE.md`).
- Antigravity → `.gemini/GEMINI.md` (derivado de `core/CORE.md`, ADR-044).
- Otra herramienta (Codex, Cursor, Copilot…) → tomar `core/CORE.md` como
  referencia.

---

## Estructura

| Ruta | Qué es |
|---|---|
| `core/CORE.md` | Núcleo Always On — fuente del `AGENTS.md` neutral y del `CLAUDE.md` que reciben los kits |
| `core/agents-map.md` | Plantilla del `AGENTS.md` de los kits: solo lo esencial del proyecto, sin las reglas generales (ADR-036) |
| `.gemini/GEMINI.md` | Núcleo Always On del kit de Antigravity. **Derivado** de `core/CORE.md`: no se edita a mano (ADR-044) |
| `.agents/rules/` | Las 9 rules técnicas — fuente única para ambos tools |
| `.agents/skills/` | Skills del kit — se copian tal cual a los dos tools. Incluye los 7 workflows (skills con `metadata: kind: workflow`, ADR-020): Claude los recibe como `.claude/commands/` |
| `.agents/agents/` | 5 subagentes de Antigravity (fuente e instalación local) |
| `.claude/agents/` | 6 subagentes de Claude Code (fuente e instalación local), 4 por defecto (ADR-027, ADR-045); `server-inspector` y `server-operator` van solo en el ZIP, no en el plugin (ADR-026) |
| `.claude/hooks/` | `personal-data-guard.mjs` es un hook global que se instala a mano por equipo y no viaja en ningún kit (ADR-034). El resto son hooks de los subagentes: `readonly-bash.mjs` impone el solo lectura en los revisores (ADR-021), `web-guard.mjs` revisa lo que `web-researcher` manda a internet (ADR-022) y `ssh-guard.mjs` controla los agentes de servidores (ADR-026). `shell-parse.mjs` es el parser que comparten `readonly-bash` y `ssh-guard`. Viajan en el ZIP con cada agente que los usa, junto con lo que importan |
| `git-hooks/` | Freno de secretos al commitear (ADR-041): `pre-commit` corre `secret-scan.mjs`; el resto de los hooks son puentes a los del repo. Se activa por equipo con `core.hooksPath` global y no viaja en ningún kit |
| `docs-templates/` | Plantillas `/docs` que se empaquetan en los kits |
| `docs/` | Documentación de este repo: `01_PRD`, `02_TASKS`, `03_DECISIONS`, `ARCHITECTURE`, `DATA_MODEL` y el recordatorio de la pausa. El changelog vive en la raíz (ADR-025) |
| `scripts/` | Generadores y guards (ver Comandos) |
| `site/` | Sitio Next.js 16 (App Router, React 19, next-intl, Tailwind 4) — deploy en Vercel |
| `site/src/stack/` | Motor, catálogo, tipos y tests de Stack Chooser (`/stack`, ADR-042): puros, sin React. La interfaz está en `site/src/components/stack/`. Su documentación de origen está en `docs/stack-chooser/` |
| `video-kit/` | Kit de video (ADR-043): `template/` es lo que recibe un proyecto de video (`AGENTS.md`, docs cortos y carpetas base). Es público: sin datos personales ni cosas propias de un canal. No entra en `site/`, el kit global ni el plugin |
| `video-site/` | Sitio del kit de video (ADR-047), aparte de `site/`: explica el kit y lo entrega en un ZIP. Lee `video-kit/template/` en cada build. Un archivo nuevo en la plantilla necesita su texto en `video-site/messages/` |

## Fuente vs. derivados

Editar siempre la fuente, nunca un derivado.

- **Fuente** (lo que `site/scripts/generate-manifest.mjs` lee para armar el
  manifest y los kits): `.agents/rules/`, `.agents/skills/` (workflows incluidos),
  `.agents/agents/`, `core/CORE.md`, `core/agents-map.md`,
  `.claude/agents/`, `.claude/hooks/` y `docs-templates/`.
- **Los núcleos del kit global no tienen fuente propia**: `~/.claude/CLAUDE.md`,
  `~/.codex/AGENTS.md` y `~/.gemini/GEMINI.md` salen de `core/CORE.md`. El
  `AGENTS.md` de un proyecto nuevo sale de `core/agents-map.md` (ADR-036). Si se
  reescribe el título, § 3 punto 2, § 5, § 6, el título de § 7, la línea del
  Inspector o la nota de subagentes de § 8 en `CORE.md`, el armado falla a
  propósito: ajustar `scripts/lib/global-kit.mjs`.
- **Lo que viaja a los proyectos no cita el núcleo:** comandos, skills propias,
  agentes, rules y plantillas dicen la regla en el lugar, sin "§ N" ni
  "Regla de Oro". Otra IA no tiene el núcleo. El generador falla si aparece
  una cita (`assertNoCoreReferences()`).
- Este `AGENTS.md` (el de la raíz) es solo del repo y no se empaqueta.
- **Kit global** (ADR-038, ADR-039): `scripts/lib/global-kit.mjs` decide qué va
  a cada carpeta personal; el generador publica un JSON por herramienta en
  `site/public/global-kit/` y `scripts/install-global.mjs` lo instala, desde el
  repo o desde el ZIP de `/instalar`. El instalador viaja suelto en el ZIP:
  solo puede usar módulos de Node. Como una skill
  personal pisa a la del proyecto, después de editar una rule o una skill acá
  hay que reinstalar para verla en la sesión.
- **Derivados — se regeneran, no se editan a mano:**
  - `.claude/commands/` y `.claude/skills/<regla>/SKILL.md` (las 9 rules
    convertidas) ← `node scripts/sync-claude-kit.mjs` después de editar
    cualquier workflow o rule.
  - `.claude-plugin/plugin.json` y `marketplace.json` ←
    `node scripts/build-plugin.mjs`.
  - `.gemini/GEMINI.md` ← `node scripts/sync-gemini-core.mjs` después de editar
    `core/CORE.md` (ADR-044).
  - `site/public/manifest.json` y `site/public/global-kit/` ← los regenera
    `prebuild`/`predev` del sitio.
  - La tabla de tokens de `README.md` y `README.es.md` ← `python scripts/update-token-table.py`.
- **Skills de terceros vendorizadas** (en `.agents/skills/` y `.claude/skills/`):
  no editarlas — se actualizan reinstalando (ver `skills-lock.json` y README
  § Skills de diseño de terceros). Excepción: `brainstorming` y
  `web-design-guidelines` están adaptadas para que la IA no actúe sin permiso;
  reinstalarlas del origen borra esa adaptación. Una skill de terceros nueva
  suma su línea en `THIRD_PARTY_NOTICES.md` (ADR-048).

## CORE → GEMINI

`core/CORE.md` es la única fuente del núcleo. `.gemini/GEMINI.md` se genera de
ahí: se edita `CORE.md` y se corre `node scripts/sync-gemini-core.mjs` en el
mismo commit (`--check` falla si quedó atrás). El kit y el sitio lo arman
directo desde `CORE.md`, sin pasar por el archivo.

Lo propio de Antigravity son 6 puntos, escritos en `buildGeminiMd()` de
`scripts/lib/global-kit.mjs`: el título, § 3 punto 2 (fallback de documentación),
§ 6 (jerarquía), el título de § 7 ("Workflows"), la línea del Inspector y la
nota de subagentes de § 8. Un cambio en esos puntos de `CORE.md` se replica ahí.

## Comandos

```bash
node scripts/sync-claude-kit.mjs          # regenera comandos y rules→skills de Claude
node scripts/build-plugin.mjs --check     # falla si el plugin quedó atrás de la fuente
node scripts/sync-gemini-core.mjs         # regenera .gemini/GEMINI.md desde CORE.md (--check: falla si quedó atrás)
node scripts/install-global.mjs           # ¿kit global al día? --write lo instala en ~/.claude, ~/.gemini, ~/.codex y ~/.agents (ADR-038)
node scripts/new-video-project.mjs <dir> # copia el kit de video a un proyecto, sin pisar archivos (ADR-043)
node scripts/test-readonly-bash.mjs       # casos del hook de solo lectura de los revisores
node scripts/test-web-guard.mjs           # casos del hook de web-researcher
node scripts/test-ssh-guard.mjs           # casos del hook de los agentes de servidores
node scripts/test-personal-data-guard.mjs # casos del hook global de datos personales
node scripts/test-secret-scan.mjs         # casos del freno de secretos al commitear
python scripts/update-token-table.py      # tabla de tokens de los dos README
python scripts/make-desktop-zips.py       # ZIPs de skills para Claude Desktop (skills-desktop/, gitignored)

cd site && npm install && npm run dev     # sitio en local (regenera el manifest)
cd site && npm run build                  # build de producción
cd video-site && npm test                 # sitio de video: el ZIP es igual a la plantilla
```

## Convenciones

- Identificadores y nombres de archivo en inglés; comentarios y documentación
  en español (ADR-009). Excepción: el `README.md` va en inglés, con su
  traducción en `README.es.md`; un cambio en uno se replica en el otro en el
  mismo commit (ADR-040). El sitio abre en inglés.
- Commits: Conventional Commits (`feat` / `fix` / `refactor` / `docs` /
  `chore` / `perf`).
- Finales de línea LF en todo el repo (`.gitattributes`). Los guards `--check`
  comparan byte a byte.
- Una skill nueva en `.agents/skills/` o una plantilla nueva en `docs-templates/`
  necesita su texto de interfaz en `site/messages/es.json` y `en.json`
  (`SkillData.<id>` / `DocTemplates.descriptions.<archivo>`): sin eso el build
  rompe el prerender. `site/scripts/check-messages.mjs` lo verifica en
  `predev`/`prebuild`. Antes de abrir un PR que toque el sitio, correr
  `npm run build`, no solo `tsc`.
- Antes de codificar un cambio, registrarlo en `docs/02_TASKS.md`; al cerrarlo,
  borrarlo de ahí y sumar una línea al `CHANGELOG.md` de la raíz (ADR-025: este
  repo no tiene `docs/04_CHANGELOG.md`).

## Dónde va cada cosa en `/docs`

- `DATA_MODEL.md` — entidades y campos técnicos.
- `03_DECISIONS.md` — decisiones con alternativas evaluadas y trade-offs (ADR), con su línea en el índice.
- `BACKLOG.md` — tareas en espera cuando `02_TASKS.md` llega al tope (ADR-046). No se lee al empezar la sesión.
- `plans/T-xx.md` — plan de una página de una tarea grande (ADR-050). Se borra al cerrarla.
- `CONTEXT.md` — glosario del dominio, sin numerar (ADR-012). Lenguaje del
  negocio, no esquema ni decisiones. Lo mantiene la skill `domain-modeling`.

## Stack Chooser (`/stack`)

- **Agregar una tecnología es agregar un registro al catálogo** (`site/src/stack/catalog/`, un `tech({...})`); no se toca el motor.
- Una ficha solo lleva `verifiedAt` y `source` si se contrastó con documentación vigente (Context7 o la fuente oficial). Lo demás queda en `null`: no se marca verificado de memoria. `source` dice qué parte de la ficha se confirmó.
- Los puntajes del motor son una heurística que ordena, no demuestra. La verificación solo desempata, nunca suma puntos (Stack Chooser ADR-003).
- `npm test` (en `site/`) revisa la integridad del catálogo y recorre más de mil combinaciones de respuestas. Ninguna ficha nueva puede romperlo.
- `engine/` y `catalog/` no importan React. Las respuestas y el stack armado solo se guardan en `localStorage`; las inválidas se descartan al leerlas (`components/stack/storage.ts`).
