// usage: node render.mjs <pdf> <outdir> [scale]
import * as mupdf from "mupdf";
import fs from "fs";
import path from "path";
const [pdf, out, sc = "0.6"] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf");
const n = doc.countPages();
for (let i = 0; i < n; i++) {
  const page = doc.loadPage(i);
  const b = page.getBounds();
  const w = b[2] - b[0];
  const s = Math.min(Number(sc) * 2, 1400 / w); // cap ~1400px wide
  const pix = page.toPixmap(mupdf.Matrix.scale(s, s), mupdf.ColorSpace.DeviceRGB, false, true);
  fs.writeFileSync(path.join(out, String(i + 1).padStart(3, "0") + ".jpg"), pix.asJPEG(82));
}
console.log(path.basename(pdf), n, "pages");
