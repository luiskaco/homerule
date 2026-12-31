---
name: project-planning
description: >
  Usar antes de codificar un proyecto nuevo o una iniciativa grande (afecta
  más de 3 archivos, tiene más de una arquitectura válida, o incluye una
  decisión irreversible). Convierte una idea ya validada en los documentos
  de planificación de `/docs` que define este kit (`01_PRD.md` …
  `03_DECISIONS.md` + `TESTING.md`), en orden, antes de escribir código. Para
  una sola tarea grande de un proyecto que ya existe, escribe un plan de una
  página en `docs/plans/`.
---

# Project Planning

Lleva una idea aprobada hasta un plan de implementación completo, escribiendo
en los documentos de `/docs` del proyecto (`01_PRD`, `02_TASKS`,
`03_DECISIONS`, `04_CHANGELOG` y los opcionales que hagan falta) — no crea
archivos, carpetas ni convenciones propias.

Hay dos caminos:

- **Proyecto nuevo o iniciativa de varias tareas:** el "Proceso" completo, un
  documento a la vez.
- **Una sola tarea grande en un proyecto que ya tiene sus documentos:** ir directo
  a "Plan de una tarea".

## Cuándo usar

- Proyecto nuevo, o una tarea con más de una arquitectura válida, que afecta
  más de 3 archivos existentes o que incluye algo irreversible (migración,
  cambio de schema, borrado de datos).
- Para cambios chicos o incrementales, usar el workflow `/new-feature` en su
  lugar (solo toca `02_TASKS.md` y, si corresponde, `03_DECISIONS.md`).

## Antes de empezar

1. Revisar el `AGENTS.md` de la raíz del proyecto:
   si define otro stack, otras rutas de documentación o excepciones a las
   reglas, tiene prioridad sobre la tabla de abajo.
2. Revisar si ya hay una idea validada con el usuario — por ejemplo el resumen
   de `/grill`, un spec de la skill `brainstorming` u otra conversación previa. Si
   existe, es el insumo del paso 1 del proceso: su contenido se vuelca en
   `01_PRD.md`, que pasa a ser la fuente de verdad a partir de ahí
   (el spec original queda como borrador histórico, no se sigue actualizando
   en paralelo). No repreguntar desde cero lo que ya se acordó.
3. Si todavía no hay una idea validada, pasar primero por `/grill` (o por
   `brainstorming`, si el proyecto la tiene). `project-planning` empieza donde
   esos terminan.

## Proceso (en orden, un documento a la vez)

1. **`01_PRD.md`** — Problema, usuarios, criterios de éxito, fuera de
   alcance. Cada requisito con ID (`RF-01`, `RNF-01`), prioridad (M/S/C) y
   criterios de aceptación en formato EARS ("CUANDO \<evento\>, EL SISTEMA
   DEBE \<comportamiento\>") en vez de frases vagas tipo "debería andar bien"
   — reduce la ambigüedad que después se paga en retrabajo, y cada criterio
   pasa a ser un test. Presentar y esperar aprobación antes de seguir.
2. **`ARCHITECTURE.md`** — Visión general, componentes, flujo de datos, APIs,
   integraciones y riesgos, indicando qué `RF-xx` implementa cada parte. Si
   hay más de un enfoque válido, presentar 2–3 con sus trade-offs y una
   recomendación antes de fijarlo.
3. **`DATA_MODEL.md`** — Solo si el proyecto guarda datos propios: entidades
   y campos.
4. **`TESTING.md`** — Cómo se va a verificar cada requisito: niveles de
   test, herramienta y tabla de trazabilidad `RF-xx` → test (los tests
   todavía no existen — la tabla arranca en "pendiente").
5. **`02_TASKS.md`** — Desglosar el plan en tareas concretas bajo
   `## Abiertas` (como mucho 10, en 2–3 líneas cada una), con ID (`T-01`), el requisito que cubren y su criterio de
   "hecho cuando". Cada tarea tiene que poder ejecutarse sin releer los documentos
   anteriores. Completar también "Dónde quedó" con el primer paso.
6. **`03_DECISIONS.md`** — Loguear como ADR cualquier decisión con
   trade-offs relevantes tomada en el camino (no solo arquitectura — también
   producto o datos, si no era obvia), con su línea en el índice.

Presentar cada documento y esperar aprobación del usuario antes de pasar al
siguiente. No escribir código hasta que `02_TASKS.md` tenga al menos la
primera tarea aprobada.

## Plan de una tarea

Un archivo por tarea, `docs/plans/T-xx.md`, con el mismo ID que en
`02_TASKS.md`. Sirve para que el usuario apruebe antes de programar y para que
otro agente la haga sin haber visto la conversación.

**Cuándo:** la tarea cumple alguna condición de "Cuándo usar" o la va a
programar otro agente. Una tarea chica no lleva plan: alcanza con sus 2–3 líneas
en `02_TASKS.md`.

```markdown
# T-xx · Título (RF-xx)

Estado: espera aprobación | aprobado el YYYY-MM-DD

## Qué cambia
Lo que va a notar quien usa el sistema, en 2–4 líneas.

## Reglas
Comportamiento, permisos y casos límite, numerados.

## Fuera de alcance

## Técnica
Archivos y puntos exactos, datos, API y migración con su vuelta atrás. Separar
lo verificado en el código de lo supuesto.

## Entregas
Partes que se pueden subir por separado, en orden.

**Hecho cuando:** criterio verificable.
```

- **Una página, hasta unas 60 líneas.** Si no entra, partir la tarea en dos.
- **Solo el plan:** el avance va en los commits, y las auditorías o informes no se
  pegan acá.
- **Cada dato en un solo lugar:** `02_TASKS.md` queda en 2–3 líneas con el enlace al
  plan. Si la tarea cambia un requisito o la arquitectura, se actualiza ese
  documento y el plan lo cita.
- **No programar** hasta que el usuario lo apruebe; ahí se anota la fecha en
  "Estado". Si algo cambia en el camino, se corrige el plan y se avisa.
- **Al cerrar la tarea se borra**, en el mismo commit que la saca de `02_TASKS.md`.
  Antes, lo que siga valiendo pasa a `03_DECISIONS.md` u otro documento. La historia
  queda en git.

## Auto-revisión antes de dar por cerrada cada fase

- **Placeholders:** ¿queda algún "TBD", sección vacía o requisito vago?
- **Consistencia:** ¿contradice algo ya escrito en un documento anterior?
- **Alcance:** ¿este documento sigue resolviendo lo que dice
  `01_PRD.md`, o se infló? Si se infló, marcarlo y proponer partirlo
  antes de seguir.

Corregir inline y seguir — no hace falta una segunda pasada de revisión.

## Qué NO hacer

- No inventar archivos ni carpetas nuevas (nada de `spec.md`, `plan.md` o
  `tasks.md` sueltos) — este kit ya tiene su propia convención de `/docs`. La
  única carpeta de planes es `docs/plans/`, con las reglas de arriba.
- No escribir `RUNBOOK.md` durante la planificación: se completa a más
  tardar en el primer deploy, cuando hay algo real que operar.
- No saltar directo a `02_TASKS.md` sin pasar por los documentos anteriores en proyectos o
  iniciativas grandes — para cambios chicos ya está `/new-feature`.
- No resolver solo una decisión arquitectónica ambigua: presentar las opciones
  y esperar la respuesta del usuario antes de fijarla en `ARCHITECTURE.md`.
