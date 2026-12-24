import JSZip from "jszip";
import type { Kit } from "./kit";

export async function buildKitZip({ files, emptyDirs }: Kit): Promise<Uint8Array<ArrayBuffer>> {
  const zip = new JSZip();
  for (const file of files) zip.file(file.path, file.content);
  for (const dir of emptyDirs) zip.folder(dir);
  return zip.generateAsync({ type: "uint8array", compression: "DEFLATE" }) as Promise<Uint8Array<ArrayBuffer>>;
}

export function downloadZip(data: Uint8Array<ArrayBuffer>, filename: string) {
  const url = URL.createObjectURL(new Blob([data], { type: "application/zip" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Safari puede cancelar la descarga si la dirección se libera en el mismo instante.
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
