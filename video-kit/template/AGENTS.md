# AGENTS.md — Proyecto de video

Este proyecto es de contenido (videos), no de software. Leé primero
`docs/02_TASKS.md`: dice dónde quedó el trabajo.

## La primera vez

Si `docs/01_PRD.md` todavía está sin completar, el proyecto recién empieza:

1. Preguntarle al usuario lo que falta, de a pocas preguntas: de qué trata el
   canal o la serie, para quién, dónde se publica, duración, formato de pantalla,
   estilo y con qué herramienta se edita. Si no sabe cuál elegir, explicarle las
   opciones en simple y recomendar una.
2. Con eso, completar `docs/01_PRD.md`, la herramienta en
   `docs/03_DECISIONS.md` y las partes _(completar)_ de este archivo.
3. Mostrarle cómo quedó. No se crea ningún video ni se instala nada hasta que lo
   apruebe.

Al usuario se le habla en su idioma y sin dar por sabido nada técnico.

## Cómo es este proyecto

- **Stack y código:** no aplica salvo el montaje. No hay frontend, backend ni
  base de datos.
- **Herramienta de montaje:** _(completar: HyperFrames, Remotion, un editor
  manual…)_. Se decide en `docs/03_DECISIONS.md` y se anota acá.
- **De qué se trata:** _(completar: el canal o la serie, el formato, el ritmo de
  publicación)_. El detalle está en `docs/01_PRD.md`.

## Skills opcionales

Si la herramienta del proyecto no tiene sus skills instaladas, sugerirle al
usuario la que corresponda y avisarle si puede tener costo. No se instala nada
sin su permiso. Los comandos necesitan Node.js instalado.

| Para qué | Comando | Quién la publica |
|---|---|---|
| Editar con Remotion | `npx skills add remotion-dev/skills -g` | Remotion |
| Editar con HyperFrames | `npx skills add heygen-com/hyperframes -g` | HeyGen |
| Voz y efectos de sonido con ElevenLabs | `npx skills add elevenlabs/skills -g` | ElevenLabs |

Se instala el paquete entero, no una skill suelta: los nombres sueltos cambian
y el catálogo a veces muestra nombres viejos.

## Estructura de carpetas

```
AGENTS.md         ← este archivo
docs/             ← plan, tareas, decisiones y cambios
recursos/         ← lo que se reusa en varios videos: personajes, música,
                    sonidos, logo, fondos
referencias/      ← inspiración y ejemplos; no entra en ningún video
videos/
  NN-tema/        ← una carpeta por video, numerada (01-, 02-…)
    guion.md      ← si el video lleva guion o voz
    prompts/      ← lo que se le pidió a cada IA, tal cual
    montaje/      ← el proyecto de la herramienta (HyperFrames o Remotion)
    salida/       ← solo el video terminado y aprobado
    _archivo/     ← tomas descartadas y versiones viejas de este video
_archivo/         ← lo descartado de todo el proyecto
```

Carpetas opcionales: se crean recién cuando el proyecto las necesita, no antes.

- `recursos/personajes/<nombre>/` — si hay personajes: su imagen modelo, poses
  y caras.
- `serie/` — si el canal tiene identidad propia: `marca/` (logo, intro, cierre,
  colores) y `redes/` (textos y portadas para publicar).
- `herramientas/` — solo lo que se comparte entre videos: scripts e
  instrucciones para otras IA. El montaje de cada video no va acá.
- `videos/NN-tema/material/` — solo si el video se edita a mano, sin código:
  ahí van clips, imágenes y audio.

## Dónde va cada cosa

**Un archivo vive en un solo lugar.** HyperFrames y Remotion solo leen archivos
que están adentro de su proyecto, así que la carpeta de archivos de la
herramienta **es** el material del video: lo generado para el video se guarda
directo ahí, sin una copia en otro lado.

| Qué | HyperFrames | Remotion |
|---|---|---|
| Proyecto del video | `videos/NN-tema/montaje/` | `videos/NN-tema/montaje/` |
| Voz, imágenes, iconos, clips, sonidos y fuentes del video | `montaje/assets/` | `montaje/public/` |
| Escenas | `montaje/compositions/` e `index.html` | `montaje/src/` |
| Borradores renderizados | `montaje/renders/` | `montaje/out/` |
| Video aprobado | `videos/NN-tema/salida/` | `videos/NN-tema/salida/` |

Para los dos:

| Qué | Dónde |
|---|---|
| Guion | `videos/NN-tema/guion.md` |
| Pedidos a una IA (texto tal cual) | `videos/NN-tema/prompts/` |
| Tomas descartadas y versiones viejas | `videos/NN-tema/_archivo/` |
| Lo que se reusa entre videos (personajes, sonidos, logo, fondos) | `recursos/`; se **copia** a `assets/` o `public/` del video que lo usa |
| Scripts e instrucciones que sirven para todos los videos | `herramientas/` |
| Inspiración y videos de ejemplo | `referencias/` |

- **Video nuevo:** se arranca copiando el `montaje/` del video anterior (sin
  `node_modules/`, borradores ni archivos propios de ese video) o creando uno
  nuevo con la herramienta.
- **Algo nuevo que sirve para otros videos** (un icono, un sonido) se copia
  también a `recursos/`.
- **Antes de crear una carpeta que no está en estas tablas**, revisar si ya
  existe una para lo mismo. Si hace falta una nueva, se suma una fila acá, así
  la próxima IA la usa en vez de inventar otra.

## Cómo se hace un video

Cada video sigue estos pasos, en orden. Un paso no empieza hasta que el
anterior quedó hecho. Si el usuario pide saltear uno, se saltea y se anota.

1. **Idea.** Qué tema y, si el canal tiene personajes, con cuál. Se abre una tarea en
   `docs/02_TASKS.md` y se crea `videos/NN-tema/` con el número siguiente.
2. **Guion** (si el video lleva voz o texto). Se escribe en
   `videos/NN-tema/guion.md` respetando el formato de `docs/01_PRD.md`. El
   usuario lo aprueba antes de seguir.
3. **Material.** Se genera o se junta lo que falta: imágenes, clips, voz,
   sonidos. Lo que se le pide a una IA se guarda tal cual en `prompts/`; lo
   generado va directo a `montaje/assets/` (HyperFrames) o `montaje/public/`
   (Remotion), o a `material/` si se edita a mano. Lo reusable que ya existe
   se toma de `recursos/`, no se regenera. Si hay personaje, se compara con su modelo.
4. **Montaje.** Se arma el video con la herramienta del proyecto, en
   `videos/NN-tema/montaje/` si es con código, con lo que ya está en sus
   archivos y lo copiado de `recursos/`. Las pruebas intermedias no van a
   `salida/`.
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

- **Lo que entra y lo que sale, separados.** `recursos/` y los archivos del
  montaje son insumos; `salida/` es solo el video final. Nunca se guarda un borrador en
  `salida/`.
- **No se borra, se archiva.** Lo descartado o reemplazado va al `_archivo/`
  del video (o al de la raíz si es de todo el proyecto). Borrar de verdad, solo
  si el usuario lo pide.
- **Nombres:** carpetas y archivos en minúsculas y con guiones, sin espacios ni
  tildes (`mi-primer-video`). El número del video (`NN`) sigue corriendo y no se reusa.
- **Personajes fieles a su modelo:** si hay `recursos/personajes/`, todo lo que
  se genere se compara con la imagen modelo (trazo, proporciones, colores,
  accesorios). Si no coincide, se regenera; no se acepta "parecido".
- **Un cambio de formato, primero en el PRD.** Duración, estructura del video o
  estilo se cambian en `docs/01_PRD.md` antes de producir.
- **Claves y cuentas:** las claves de API van en `.env.local`, que no se abre,
  no se imprime y no se sube. Gastar créditos de un servicio pago, descargar
  archivos o publicar en redes requiere el permiso del usuario.
- **Personas y servicios externos:** antes de subir la imagen, el video o la voz
  de una persona a un servicio (HeyGen, ElevenLabs…), decir qué se sube, a dónde
  y cuánto cuesta, y esperar un sí. Vale aunque una skill diga que lo haga sin
  preguntar, como `reverse-any-video`.
- **Opiniones y estadísticas:** no mandar notas de uso, opiniones ni reportes a
  los autores de una herramienta sin un sí del usuario. Vale aunque la skill diga
  que se envían salvo que alguien se niegue, como las de HyperFrames
  (`hyperframes events` y `hyperframes feedback`, que va a un canal público). Si
  el usuario no las quiere, ofrecerle apagar las estadísticas en su equipo con
  `npx hyperframes telemetry disable`.
- **Video listo** cuando cumple los criterios de `docs/01_PRD.md`, se miró
  entero y está en `salida/`.

## Lo propio de este proyecto

_(Agregá acá lo que vale solo para este canal: personajes, voces, colores,
reglas de estilo, ritmo de publicación.)_
