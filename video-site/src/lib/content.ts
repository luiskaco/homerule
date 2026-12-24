/** Los 7 pasos de un video, en el orden de `video-kit/template/AGENTS.md`. */
export const STEPS = [
  { id: "idea", you: true, path: "videos/01-mi-tema/" },
  { id: "script", you: true, path: "videos/01-mi-tema/guion.md" },
  { id: "material", you: false, path: "videos/01-mi-tema/montaje/" },
  { id: "editing", you: false, path: "videos/01-mi-tema/montaje/" },
  { id: "review", you: true, path: "docs/02_TASKS.md" },
  { id: "output", you: false, path: "videos/01-mi-tema/salida/" },
  { id: "publish", you: true, path: "docs/04_CHANGELOG.md" },
] as const;

/**
 * Herramientas opcionales. Los comandos son los del `AGENTS.md` del kit (hay un
 * test que lo comprueba). Costos y datos se contrastaron el 2026-12-24 con la
 * documentación oficial de cada una; el texto está en messages/es.json.
 */
export const TOOLS = [
  {
    id: "hyperframes",
    name: "HyperFrames",
    publisher: "HeyGen",
    command: "npx skills add heygen-com/hyperframes -g",
    source: "https://github.com/heygen-com/hyperframes/blob/main/docs/faq.mdx",
  },
  {
    id: "remotion",
    name: "Remotion",
    publisher: "Remotion",
    command: "npx skills add remotion-dev/skills -g",
    source: "https://www.remotion.dev/docs/license/faq",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    publisher: "ElevenLabs",
    command: "npx skills add elevenlabs/skills -g",
    source: "https://elevenlabs.io/pricing/api",
  },
] as const;
