/** Resizes photos with Vercel's image service. The allowed widths are listed under "images" in vercel.json. */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality || 75}`;
}
