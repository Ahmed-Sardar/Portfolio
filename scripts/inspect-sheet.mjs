import sharp from "sharp";

const src = "assets/source/contact-sheet.png";
const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, ch = info.channels;

const colStat = [];
for (let x = 0; x < W; x++) {
  let sum = 0;
  for (let y = 0; y < H; y += 4) {
    const i = (y * W + x) * ch;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    sum += Math.max(r, g, b) - Math.min(r, g, b);
  }
  colStat.push(sum);
}
const rowStat = [];
for (let y = 0; y < H; y++) {
  let sum = 0;
  for (let x = 0; x < W; x += 4) {
    const i = (y * W + x) * ch;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    sum += Math.max(r, g, b) - Math.min(r, g, b);
  }
  rowStat.push(sum);
}

function lowestRuns(stat, span) {
  // return 15 lowest local values around expected grid lines
  const idx = stat.map((v, i) => [v, i]);
  idx.sort((a, b) => a[0] - b[0]);
  const picked = [];
  for (const [, i] of idx) {
    if (picked.every(p => Math.abs(p - i) > span)) picked.push(i);
    if (picked.length >= 8) break;
  }
  return picked.sort((a, b) => a - b);
}

console.log("lowest-saturation columns:", lowestRuns(colStat, 20));
console.log("lowest-saturation rows:", lowestRuns(rowStat, 20));
