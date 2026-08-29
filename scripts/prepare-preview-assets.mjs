import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = "/Users/hikmet/scalarstructures/photos";
const output = path.resolve("public/media");
await fs.mkdir(output, { recursive: true });

const assets = [
  ["steel-frame-construction-of-an-industrial-building-2026-03-26-07-01-34-utc.jpg", "hero-steel.jpg", 2200, 1320],
  ["crane-lifting-castellated-beam-to-install-on-indus-2026-03-20-03-09-31-utc.jpg", "service-erection.jpg", 1200, 900],
  ["roofer-installing-metal-roof-with-cordless-drill-2026-03-17-20-12-11-utc.jpg", "service-roofing.jpg", 1200, 900],
  ["industrial-building-framework-during-install-corru-2026-03-24-06-26-01-utc.jpg", "service-envelope.jpg", 1200, 900],
  ["construction-workers-inspecting-metal-beams-at-con-2026-03-25-08-23-49-utc.jpg", "planning.jpg", 1400, 1000],
  ["construction-worker-smiling-on-metal-framing-again-2026-03-24-04-41-20-utc.jpg", "safety-worker.jpg", 1200, 1500],
  ["industrial-warehouse-construction-site-2026-07-24-16-58-52-utc.jpg", "scale-warehouse.jpg", 1800, 1100],
  ["steel-structure-workshop-panoramic-view-2026-03-18-05-02-15-utc.jpg", "gallery-frame.jpg", 1600, 950],
  ["warehouse-industrial-building-with-louver-on-corru-2026-03-24-06-11-36-utc.jpg", "gallery-envelope.jpg", 1400, 1000],
  ["industrial-steel-beam-framework-bolted-to-concrete-2026-08-18-15-14-47-utc.JPG", "gallery-detail.jpg", 1400, 1000],
  ["industrial-bolts-and-construction-components-on-co-2026-03-26-11-44-16-utc.jpg", "gallery-bolts.jpg", 1200, 900],
  ["aerial-view-of-the-construction-project-site-2026-03-18-09-51-11-utc.jpg", "gallery-aerial.jpg", 1600, 1000],
];

for (const [input, name, width, height] of assets) {
  await sharp(path.join(source, input))
    .rotate()
    .resize(width, height, { fit: "cover", position: "attention" })
    .jpeg({ quality: 84, progressive: true })
    .toFile(path.join(output, name));
}

console.log(`Prepared ${assets.length} preview assets.`);
