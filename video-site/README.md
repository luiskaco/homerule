# Homerule Video — sitio

Sitio Next.js que explica y entrega el kit de video de este repo (ADR-047). Es
una sola página, solo en español porque el kit está en español (ADR-049).

El kit se lee de `../video-kit/template/` en cada build: para cambiar lo que se
descarga, se edita la plantilla, no este sitio.

```bash
cd video-site
npm install
npm run dev      # regenera el kit y revisa los textos antes de arrancar
npm test         # el ZIP es igual a la plantilla y los textos coinciden con ella
npm run build
```

- Un archivo o carpeta nuevos en la plantilla necesitan su descripción en
  `messages/es.json` (`Contents.items`). Sin eso, el build falla.
- Los costos y datos de las herramientas (`Tools.items`) llevan fecha de
  revisión: al actualizarlos, contrastar con la fuente oficial y cambiar la fecha.
- No hay variables de entorno para configurar: la dirección pública la completa
  Vercel.
