// Runs after `next build`: writes the WebP sizes that src/image-loader.ts links to.
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { deviceSizes, imageSizes } from "./image-widths.mjs";

const dir = path.join(import.meta.dirname, "../out/_next/static/media");
const photos = (await readdir(dir)).filter((file) => /\.(jpe?g|png)$/i.test(file));
if (photos.length === 0) throw new Error(`No photos found in ${dir}`);

const widths = [...imageSizes, ...deviceSizes];
await Promise.all(
  photos.flatMap((file) =>
    widths.map((width) =>
      sharp(path.join(dir, file))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(path.join(dir, file.replace(/\.\w+$/, `-${width}.webp`))),
    ),
  ),
);
console.log(`Optimized ${photos.length} photos at ${widths.length} widths`);
