# Requisitos del producto (PRD)

## Problema

Configurar un agente de IA (Antigravity/Gemini o Claude Code) con reglas,
workflows, skills y documentación coherentes lleva horas por proyecto, y cada
proyecto termina con copias divergentes. Luis trabaja varios proyectos en
paralelo (agencia Orange Latam + propios) y necesita que todos arranquen con el
mismo sistema de reglas, mantenido en un solo lugar.

## Objetivos

- Una sola fuente de reglas (`.agents/rules/`, `core/CORE.md`, workflows) que
  se edita una vez y se distribuye a los dos tools.
- Kits descargables por stack en ZIP, autocontenidos, desde el sitio
  (`site/`, Next.js en Vercel).
- Que instalar un kit en un proyecto nuevo tome minutos: copiar el ZIP y
  seguir el `INSTALL.md` incluido.

## Alcance

### Incluido

- Rules de Antigravity (`.agents/rules/`) con triggers por contexto.
- Núcleo global por tool: `GEMINI.md` (Antigravity) y `CORE.md` → `CLAUDE.md`
  (Claude Code).
- 6 workflows/comandos manuales compartidos en contenido.
- 9 subagentes de Claude Code (`.claude/agents/`).
- Skills externas vendorizadas y catálogo de skills en el sitio.
- Plantillas de documentación `/docs`: 4 fijas y 5 opcionales (`docs-templates/`).
- Sitio generador de ZIPs por stack, ES/EN.

### Fuera de alcance

- Traducir al inglés el contenido empaquetado (ADR-005/ADR-009 — pendiente si
  el hub se hace público internacional).
- Soporte para tools distintos de Antigravity y Claude Code.
- ZIP híbrido "Antigravity + Claude" (eliminado por ADR-006).

## Usuarios y casos de uso

- **Luis (único usuario hoy):** arranca un proyecto nuevo → baja el ZIP de su
  stack → instala → el agente ya conoce reglas, docs y comandos.
- **Mantenimiento:** edita una regla en `.agents/rules/` → el generador emite
  los dos formatos → los proyectos futuros la reciben.

## Requisitos funcionales

- El generador (`site/scripts/generate-manifest.mjs`) recoge el contenido por
  carpeta sin configuración manual por archivo.
- Cada ZIP es autocontenido: no referencia rutas del otro tool (ADR-006).
- Los presets por stack preseleccionan rules, skills, comandos y agentes
  relevantes (`site/src/lib/presets.ts`).

## Requisitos no funcionales

- Presupuesto de contexto: rule más grande < 24.000 bytes (límite por archivo de
  Antigravity; las rules Always On comparten además 20.000 tokens);
  base Always On ~2k tokens, caso típico < 7k (ver tabla del README).
- El sitio no requiere backend ni variables de entorno: manifest en build time,
  ZIP armado en el navegador.
- Todo archivo distribuido usa LF y frontmatter con `description` no vacío.

## Sitio del kit de video (ADR-047)

**Problema:** el kit de video (`video-kit/`) solo se copia con un comando desde
este repo. Nadie más puede verlo ni usarlo.

**Para quién:** personas que editan videos con ayuda de una IA y quieren un
proyecto ordenado desde el primer video. No hace falta que sepan programar ni
que tengan instalado el kit de Homerule.

**Éxito:** alguien que no conoce el repo entiende qué es, lo descarga y le da el
primer mensaje a su IA sin pedir ayuda.

| ID | Prioridad | Requisito | Se verifica con |
|---|---|---|---|
| `RF-01` | M | CUANDO alguien entra al sitio, EL SISTEMA DEBE mostrar qué es el kit, para quién es y los 7 pasos de un video | Revisión en el navegador |
| `RF-02` | M | CUANDO alguien pulsa descargar, EL SISTEMA DEBE entregar un ZIP con todos los archivos y carpetas de `video-kit/template/`, incluidas las vacías | Test que compara el ZIP con la plantilla |
| `RF-03` | M | CUANDO alguien elige un archivo del kit, EL SISTEMA DEBE mostrar su contenido antes de descargarlo | Revisión en el navegador |
| `RF-04` | M | CUANDO alguien termina la descarga, EL SISTEMA DEBE mostrar cómo empezar y un primer mensaje para copiar y darle a su IA | Revisión en el navegador |
| `RF-05` | S | CUANDO alguien mira las herramientas opcionales, EL SISTEMA DEBE mostrar el comando de cada una, quién la publica, si puede tener costo y qué datos puede enviar | Revisión contra la fuente oficial |
| `RF-06` | M | SI falla el armado del ZIP, EL SISTEMA DEBE avisarlo y permitir reintentar | Prueba con el fallo forzado |
| `RF-07` | S | CUANDO alguien está en un sitio, EL SISTEMA DEBE ofrecer un enlace al otro | Revisión en el navegador |
| `RNF-01` | M | EL SITIO DEBE leer el kit solo de `video-kit/template/`, sin copias en el repo | Test y build |
| `RNF-02` | M | EL SITIO DEBE funcionar en celular y con teclado, y cumplir contraste AA | Revisión a 375 px y con teclado |
| `RNF-03` | M | EL SITIO DEBE funcionar sin cuentas, base de datos, variables de entorno para configurar ni estadísticas de visitas | Revisión del código |
| `RNF-04` | S | EL SITIO DEBE estar solo en español, como los archivos del kit, y las direcciones `/es` y `/en` deben llevar a la página principal (ADR-049) | Revisión en el navegador |

**Fuera de alcance:** cuentas, editor de video, catálogo de skills, elegir qué
archivos bajar y traducir el kit al inglés.
