// usage: node amb.mjs <pdf> <outdir> <minCover>  -> extracts biggest image of pages where it covers > minCover of the page, names by "COLEÇÃO X"
import * as mupdf from "mupdf"; import fs from "fs"; import path from "path";
const [pdf, out, minC = "0.45"] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf");
const res = [];
for (let i = 0; i < doc.countPages(); i++) {
  const page = doc.loadPage(i); const b = page.getBounds(); const pa = (b[2]-b[0])*(b[3]-b[1]);
  let best = null;
  const dev = new mupdf.Device({ fillImage(img, ctm) { const a = Math.abs(ctm[0]*ctm[3]-ctm[1]*ctm[2]); if (!best || a > best.a) best = { img, a }; } });
  page.run(dev, mupdf.Matrix.identity); dev.close();
  const txt = page.toStructuredText().asText().replace(/\s+/g,' ');
  const m = txt.match(/COLE[ÇC][ÃA]O\s+([A-ZÀ-Ú0-9 ]{2,30}?)(?=\s+(Collection|Colecci|Coleç|$))/i);
  if (best && best.a / pa > Number(minC)) {
    const pix = best.img.toPixmap(); const w = pix.getWidth(), h = pix.getHeight();
    if (w < 500) continue;
    let p2 = pix; const f = path.join(out, String(i+1).padStart(3,'0') + '.jpg');
    fs.writeFileSync(f, pix.asJPEG(85));
    res.push({ page: i+1, w, h, cover: +(best.a/pa).toFixed(2), name: m ? m[1].trim() : '' });
  }
}
fs.writeFileSync(path.join(out,'index.json'), JSON.stringify(res,null,1)); console.log(res.length, 'imgs');
