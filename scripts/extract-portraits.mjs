import sharp from "sharp";
import { mkdirSync } from "fs";

const src = "assets/source/contact-sheet.png";
const OUT = "public/portraits";
mkdirSync(OUT, { recursive: true });

// Layout: 5 cols x 2 rows, image 1536x1024.
const W = 1536, H = 1024;
const COLS = 5;
const GUT = 12;            // gutter safety inset
const cellW = W / COLS;    // 307.2
const rowBounds = [
  [2, 505],    // top row
  [522, H - 2] // bottom row
];

const names = [
  "front", "quarter", "quarter-far", "profile", "near-back",
  "back", "left-back", "left-profile", "lookup", "lookdown"
];

let idx = 0;
for (let row = 0; row < 2; row++) {
  for (let col = 0; col < COLS; col++, idx++) {
    const x0 = Math.min(Math.round(col * cellW) + GUT, W - 1);
    const x1 = Math.min(Math.round((col + 1) * cellW) - GUT, W);
    const [y0, y1] = rowBounds[row];
    const width = x1 - x0;
    const height = y1 - y0;
    const name = names[idx];
    await sharp(src)
      .extract({ left: x0, top: y0, width, height })
      .resize({ height: 1100, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toFile(`${OUT}/${idx + 1}-${name}.jpg`);
    console.log(`${idx + 1}-${name}.jpg  ${width}x${height} crop @ (${x0},${y0})`);
  }
}

// Hero version: front portrait, slightly larger, higher quality
await sharp(src)
  .extract({ left: GUT, top: 2, width: 283, height: 503 })
  .resize({ height: 1400 })
  .jpeg({ quality: 90, mozjpeg: true, progressive: true })
  .toFile(`${OUT}/hero-front.jpg`);
console.log("hero-front.jpg");
