import { getRequestConfig } from "next-intl/server";

/**
 * Un solo idioma: los archivos que se descargan están en español (ADR-049).
 * Los textos quedan en messages/ para poder sumar otro si algún día se traduce el kit.
 */
export default getRequestConfig(async () => ({
  locale: "es",
  messages: (await import("../../messages/es.json")).default,
}));
