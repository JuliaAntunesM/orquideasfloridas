import imagesJson from './images.json';

export interface ImageEntry {
  /** Chave semântica usada nas perguntas e componentes. */
  key: string;
  /** Arquivo em public/images/. */
  file: string;
  /** Texto alternativo obrigatório. */
  alt: string;
  /** Descrição da foto real necessária (para produção/l licença). */
  brief: string;
}

export const IMAGE_MANIFEST: Record<string, ImageEntry> = Object.fromEntries(
  (imagesJson as ImageEntry[]).map((e) => [e.key, e]),
);

export function getImage(key: string | undefined): ImageEntry | undefined {
  if (!key) return undefined;
  return IMAGE_MANIFEST[key];
}

export function imageSrc(key: string | undefined): string | undefined {
  const entry = getImage(key);
  return entry ? `/images/${entry.file}` : undefined;
}

export function imageAlt(key: string | undefined): string {
  return getImage(key)?.alt ?? '';
}
