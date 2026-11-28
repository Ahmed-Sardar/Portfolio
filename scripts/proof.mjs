import sharp from "sharp";
const files = ["1-front","2-quarter","3-quarter-far","4-profile","5-near-back","6-back","7-left-back","8-left-profile","9-lookup","10-lookdown"];
const row1 = [], row2 = [];
for (let i = 0; i < 10; i++) {
  const buf = await sharp(`public/portraits/${files[i]}.jpg`).resize({ height: 300 }).toBuffer();
  (i < 5 ? row1 : row2).push(buf);
}
const metas = await Promise.all(row1.concat(row2).map(b => sharp(b).metadata()));
const w1 = metas.slice(0,5).reduce((a,m)=>a+m.width,0), w2 = metas.slice(5).reduce((a,m)=>a+m.width,0);
const W = Math.max(w1,w2), HH = 300;
await sharp({ create: { width: W, height: HH*2+8, channels: 3, background: "#fff" } })
  .composite(row1.map((b,i)=>({ input:b, left: metas.slice(0,i).reduce((a,m)=>a+m.width,0), top: 0 }))
    .concat(row2.map((b,i)=>({ input:b, left: metas.slice(5,5+i).reduce((a,m)=>a+m.width,0), top: 308 }))))
  .jpeg({quality:85}).toFile("scripts/proof.jpg");
console.log("proof written", W, HH*2+8);
