import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = "/Users/hikmet/scalarstructures/photos";
const output = "/tmp/scalar-photo-sheets";
const files = (await fs.readdir(source))
  .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
  .sort();

await fs.mkdir(output, { recursive: true });
await fs.writeFile(path.join(output, "index.json"), JSON.stringify(files, null, 2));

const cellW = 480;
const imageH = 290;
const labelH = 70;
const columns = 3;
const perSheet = 12;

for (let start = 0; start < files.length; start += perSheet) {
  const batch = files.slice(start, start + perSheet);
  const rows = Math.ceil(batch.length / columns);
  const composites = [];

  for (let i = 0; i < batch.length; i++) {
    const file = batch[i];
    const number = start + i + 1;
    const left = (i % columns) * cellW;
    const top = Math.floor(i / columns) * (imageH + labelH);
    const image = await sharp(path.join(source, file))
      .rotate()
      .resize(cellW, imageH, { fit: "cover" })
      .jpeg({ quality: 82 })
      .toBuffer();
    const short = file.replace(/-20\d\d-.+$/, "").slice(0, 52);
    const label = Buffer.from(`<svg width="${cellW}" height="${labelH}">
      <rect width="100%" height="100%" fill="#111820"/>
      <text x="14" y="26" fill="#f5a623" font-size="20" font-family="Arial" font-weight="700">${number}</text>
      <text x="48" y="26" fill="white" font-size="14" font-family="Arial">${short}</text>
      <text x="14" y="52" fill="#9eabb7" font-size="12" font-family="Arial">${file.slice(-34)}</text>
    </svg>`);
    composites.push({ input: image, left, top });
    composites.push({ input: label, left, top: top + imageH });
  }

  await sharp({
    create: {
      width: cellW * columns,
      height: rows * (imageH + labelH),
      channels: 3,
      background: "#080d12",
    },
  })
    .composite(composites)
    .jpeg({ quality: 88 })
    .toFile(path.join(output, `sheet-${String(start / perSheet + 1).padStart(2, "0")}.jpg`));
}

console.log(`${files.length} images -> ${Math.ceil(files.length / perSheet)} sheets`);
