import generated from "@/generated/kit.json";

export interface KitFile {
  path: string;
  content: string;
}

export interface Kit {
  files: KitFile[];
  /** Carpetas que el kit trae vacías, para que cada cosa tenga su lugar. */
  emptyDirs: string[];
}

export const kit: Kit = generated;

/** Nombre del ZIP. Al descomprimirlo, el sistema crea una carpeta con este nombre. */
export const ZIP_NAME = "proyecto-de-video.zip";

/** Clave de texto de un archivo o carpeta: next-intl usa el punto como separador. */
export const messageKey = (path: string) => path.replace(/[^A-Za-z0-9_]/g, "_");
