import * as mupdf from "mupdf"; import fs from "fs"; import path from "path";
const [pdf, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf"); let n = 0;
for (let i = 0; i < doc.countPages(); i++) { const page = doc.loadPage(i); let k = 0;
  const dev = new mupdf.Device({ fillImage(img, ctm) { const w = img.getWidth(), h = img.getHeight(); if (w < 150 || h < 150) return; k++;
    try { fs.writeFileSync(path.join(out, String(i+1).padStart(3,'0') + '-' + k + '.jpg'), img.toPixmap().asJPEG(85)); n++; } catch (e) {} } });
  page.run(dev, mupdf.Matrix.identity); dev.close(); }
console.log(n);
