import type { ImageMetadata } from 'astro';
import { sitePath } from './urls';

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG}',
);

export async function imageSource(src: string): Promise<ImageMetadata | string> {
  if (!src.startsWith('/src/assets/')) return src;
  const load = images[src] ?? images[decodeURI(src)];
  if (!load) throw new Error(`Image not found: ${src}`);
  return (await load()).default;
}

export async function imageUrl(src: string): Promise<string> {
  const image = await imageSource(src);
  return typeof image === 'string' ? sitePath(image) : image.src;
}
