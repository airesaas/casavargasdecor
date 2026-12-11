import * as mupdf from "mupdf"; import fs from "fs"; import path from "path";
const [pdf, out, pages] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf"); const res = [];
for (const p of pages.split(',').map(Number)) {
  const page = doc.loadPage(p - 1); const imgs = [];
  const dev = new mupdf.Device({ fillImage(img, ctm) { const w = img.getWidth(), h = img.getHeight(); if (w < 150 || h < 150) return;
    const x0 = ctm[4], y0 = ctm[5], x1 = x0 + ctm[0] + ctm[2], y1 = y0 + ctm[1] + ctm[3]; imgs.push({ img, b: [Math.min(x0,x1), Math.min(y0,y1), Math.max(x0,x1), Math.max(y0,y1)] }); } });
  page.run(dev, mupdf.Matrix.identity); dev.close();
  const st = JSON.parse(page.toStructuredText().asJSON()); const lines = [];
  for (const bl of st.blocks) for (const ln of (bl.lines || [])) lines.push({ t: ln.text.trim(), b: [ln.bbox.x, ln.bbox.y, ln.bbox.x + ln.bbox.w, ln.bbox.y + ln.bbox.h] });
  imgs.forEach((o, k) => { const [x0, y0, x1, y1] = o.b; const ww = x1 - x0, hh = y1 - y0; if (ww > 260 || hh > 260) return;
    let best = null; for (const l of lines) { if (!/R\d{5}/.test(l.t) && !/^[A-ZÀ-Ú][\wÀ-ú ]+$/.test(l.t)) continue;
      const cx = (l.b[0] + l.b[2]) / 2; const inside = l.b[0] >= x0 - 5 && l.b[2] <= x1 + 5 && l.b[1] >= y0 - 2 && l.b[3] <= y1 + 25; if (!inside) continue;
      const d = Math.abs(l.b[1] - y1); if (!best || d < best.d) best = { d, t: l.t }; }
    const near = lines.filter(l => l.b[0] >= x0 - 5 && l.b[2] <= x1 + 5 && l.b[1] >= y0 - 2 && l.b[3] <= y1 + 25).map(l => l.t).join(' / ');
    const f = path.join(out, p + '-' + k + '.jpg'); fs.writeFileSync(f, o.img.toPixmap().asJPEG(88));
    res.push({ p, k, f: path.basename(f), size: Math.round(ww) + 'x' + Math.round(hh), near }); });
}
fs.writeFileSync(path.join(out, 'lab.json'), JSON.stringify(res, null, 1)); console.log(res.map(r => r.f + ' ' + r.size + ' | ' + r.near).join('\n'));
