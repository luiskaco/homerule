# AGENTS.md — Proyecto de video

Este proyecto es de contenido (videos), no de software. Leé primero
`docs/02_TASKS.md`: dice dónde quedó el trabajo.

## Cómo es este proyecto

- **Stack y código:** no aplica salvo el montaje. No hay frontend, backend ni
  base de datos.
- **Herramienta de montaje:** _(completar: HyperFrames, Remotion, un editor
  manual…)_. Se decide en `docs/03_DECISIONS.md` y se anota acá.
- **De qué se trata:** _(completar: el canal o la serie, el formato, el ritmo de
  publicación)_. El detalle está en `docs/01_PRD.md`.

## Estructura de carpetas

```
AGENTS.md         ← este archivo
docs/             ← plan, tareas, decisiones y cambios
recursos/         ← material que se reusa en varios videos: música, sonidos, fondos
referencias/      ← inspiración y ejemplos; no entra en ningún video
videos/
  NN-tema/        ← una carpeta por video, numerada (01-, 02-…)
    material/     ← clips, imágenes y audio de este video
    salida/       ← solo el video terminado
    _archivo/     ← borradores y versiones viejas de este video
_archivo/         ← lo descartado de todo el proyecto
```

Carpetas opcionales: se crean recién cuando el proyecto las necesita, no antes.

- `serie/` — lo que es de todo el canal: `marca/` (logo, intro, cierre,
  colores), `personajes/<nombre>/` (imagen modelo de cada personaje) y `redes/`
  (textos y portadas para publicar).
- `herramientas/` — el proyecto de montaje (HyperFrames, Remotion) o scripts.
- `videos/NN-tema/guion.md` — si el video lleva guion o voz.
- `videos/NN-tema/prompts/` — si el video se genera con IA: lo que se pidió,
  tal cual.

## Reglas de trabajo

- **Lo que entra y lo que sale, separados.** `recursos/` y `material/` son
  insumos; `salida/` es solo el video final. Nunca se guarda un borrador en
  `salida/`.
- **No se borra, se archiva.** Lo descartado o reemplazado va al `_archivo/`
  del video (o al de la raíz si es de todo el proyecto). Borrar de verdad, solo
  si el usuario lo pide.
- **Nombres:** carpetas y archivos en `kebab-case`, sin espacios ni tildes. El
  número del video (`NN`) sigue corriendo y no se reusa.
- **Personajes fieles a su modelo:** si hay `serie/personajes/`, todo lo que se
  genere se compara con la imagen modelo (trazo, proporciones, colores,
  accesorios). Si no coincide, se regenera; no se acepta "parecido".
- **Un cambio de formato, primero en el PRD.** Duración, estructura del video o
  estilo se cambian en `docs/01_PRD.md` antes de producir.
- **Claves y cuentas:** las claves de API van en `.env.local`, que no se abre,
  no se imprime y no se sube. Gastar créditos de un servicio pago, descargar
  archivos o publicar en redes requiere el permiso del usuario.
- **Video listo** cuando cumple los criterios de `docs/01_PRD.md`, se miró
  entero y está en `salida/`.

## Lo propio de este proyecto

_(Agregá acá lo que vale solo para este canal: personajes, voces, colores,
reglas de estilo, ritmo de publicación.)_
