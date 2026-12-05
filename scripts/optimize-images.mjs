import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const publicDir = path.resolve('public/images');
const bannerDir = path.join(publicDir, 'Banner');
const sizes = [480, 768, 1200, 1600];
const sources = [
  { input: path.join(publicDir, 'Sunset Infinity Pool Retreat (1).png'), output: 'hero-home', avif: true },
  ...(await fs.readdir(bannerDir, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && !/-\d+\.(?:webp|avif)$/i.test(entry.name))
    .map((entry) => ({ input: path.join(bannerDir, entry.name), output: path.parse(entry.name).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') })),
];

for (const source of sources) {
  const metadata = await sharp(source.input).metadata();
  for (const width of sizes) {
    const base = sharp(source.input).rotate().resize({ width, withoutEnlargement: true });
    await base.clone().webp({ quality: 76, effort: 6 }).toFile(path.join(bannerDir, `${source.output}-${width}.webp`));
    if (source.avif) {
      await base.clone().avif({ quality: 48, effort: 6 }).toFile(path.join(bannerDir, `${source.output}-${width}.avif`));
    }
  }
  console.log(`${source.input}: ${metadata.width}x${metadata.height} -> ${sizes.join(', ')} (${source.avif ? 'WebP + AVIF' : 'WebP'})`);
}
