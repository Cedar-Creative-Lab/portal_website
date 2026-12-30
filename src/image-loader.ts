/** The site has no image server, so link to the sizes made by scripts/optimize-images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return src.replace(/\.(jpe?g|png)$/i, `-${width}.webp`);
}
