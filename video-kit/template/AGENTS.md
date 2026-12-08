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
recursos/         ← material que se reusa en varios videos: personajes, música,
                    sonidos, fondos
referencias/      ← inspiración y ejemplos; no entra en ningún video
videos/
  NN-tema/        ← una carpeta por video, numerada (01-, 02-…)
    material/     ← clips, imágenes y audio de este video
    montaje/      ← el proyecto de montaje de este video (si es con código)
    salida/       ← solo el video terminado
    _archivo/     ← borradores y versiones viejas de este video
_archivo/         ← lo descartado de todo el proyecto
```

Carpetas opcionales: se crean recién cuando el proyecto las necesita, no antes.

- `recursos/personajes/<nombre>/` — si hay personajes: su imagen modelo, poses
  y caras.
- `serie/` — si el canal tiene identidad propia: `marca/` (logo, intro, cierre,
  colores) y `redes/` (textos y portadas para publicar).
- `herramientas/` — solo lo que se comparte entre videos: scripts e
  instrucciones para otras IA. El montaje de cada video no va acá.
- `videos/NN-tema/guion.md` — si el video lleva guion o voz.
- `videos/NN-tema/prompts/` — si el video se genera con IA: lo que se pidió,
  tal cual.

## Dónde va cada cosa

Un montaje por video: todo lo propio de un video vive dentro de su carpeta y no
se mezcla con el siguiente. Si la herramienta necesita los archivos adentro de
su proyecto, se copian a `montaje/` desde `material/` o `recursos/`.

| Qué | Dónde |
|---|---|
| Guion, listas, notas del video | `videos/NN-tema/guion.md` o `material/` |
| Pedidos a una IA (texto tal cual) | `videos/NN-tema/prompts/` |
| Clips, imágenes, voz y audio generados para el video | `videos/NN-tema/material/` |
| Proyecto de montaje del video (escenas, scripts propios) | `videos/NN-tema/montaje/` |
| Borradores renderizados | dentro de `montaje/` o en `videos/NN-tema/_archivo/` |
| Video aprobado | `videos/NN-tema/salida/` |
| Lo que se reusa entre videos (personajes, sonidos, logo, fondos) | `recursos/` |
| Scripts e instrucciones que sirven para todos los videos | `herramientas/` |
| Inspiración y videos de ejemplo | `referencias/` |

- **Video nuevo con montaje:** se arranca copiando el `montaje/` del video
  anterior y se limpia lo que no aplica.
- **Algo nuevo que sirve para otros videos** (un icono, un sonido) se copia
  también a `recursos/`.
- **Antes de crear una carpeta que no está en esta tabla**, revisar si ya
  existe una para lo mismo. Si hace falta una nueva, se suma una fila acá, así
  la próxima IA la usa en vez de inventar otra.

## Cómo se hace un video

Cada video sigue estos pasos, en orden. Un paso no empieza hasta que el
anterior quedó hecho. Si el usuario pide saltear uno, se saltea y se anota.

1. **Idea.** Qué tema o palabra y con qué personaje. Se abre una tarea en
   `docs/02_TASKS.md` y se crea `videos/NN-tema/` con el número siguiente.
2. **Guion** (si el video lleva voz o texto). Se escribe en
   `videos/NN-tema/guion.md` respetando el formato de `docs/01_PRD.md`. El
   usuario lo aprueba antes de seguir.
3. **Material.** Se genera o se junta lo que falta: imágenes, clips, voz,
   sonidos. Lo que se le pide a una IA se guarda tal cual en `prompts/`; lo
   generado va a `material/`. Lo reusable que ya existe se toma de `recursos/`,
   no se regenera. Si hay personaje, se compara con su modelo.
4. **Montaje.** Se arma el video con la herramienta del proyecto, en
   `videos/NN-tema/montaje/` si es con código, tomando todo de `material/` y
   `recursos/`. Las pruebas intermedias no van a `salida/`.
5. **Revisión.** Se mira entero, con sonido, contra el "video listo" de
   `docs/01_PRD.md`. Lo que falla vuelve al paso que corresponde. Lo aprueba el
   usuario.
6. **Salida.** El video aprobado va a `videos/NN-tema/salida/` con su nombre
   final. Borradores y versiones viejas, a `_archivo/`. Se revisa que no
   quede nada fuera de "Dónde va cada cosa": archivos sueltos en la raíz o
   archivos de un video en otro.
7. **Publicación** (si aplica). Título, descripción y portada; se publica solo
   con el permiso del usuario. Se cierra la tarea y queda una línea en
   `docs/04_CHANGELOG.md`.

Al terminar cada paso, `docs/02_TASKS.md` dice en qué paso quedó el video, así
se puede retomar sin releer todo.

## Reglas de trabajo

- **Lo que entra y lo que sale, separados.** `recursos/` y `material/` son
  insumos; `salida/` es solo el video final. Nunca se guarda un borrador en
  `salida/`.
- **No se borra, se archiva.** Lo descartado o reemplazado va al `_archivo/`
  del video (o al de la raíz si es de todo el proyecto). Borrar de verdad, solo
  si el usuario lo pide.
- **Nombres:** carpetas y archivos en `kebab-case`, sin espacios ni tildes. El
  número del video (`NN`) sigue corriendo y no se reusa.
- **Personajes fieles a su modelo:** si hay `recursos/personajes/`, todo lo que
  se genere se compara con la imagen modelo (trazo, proporciones, colores,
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
