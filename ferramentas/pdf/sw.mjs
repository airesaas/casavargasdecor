import * as mupdf from "mupdf"; import fs from "fs"; import path from "path";
const [pdf, out, pages] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf"); const res = [];
for (const p of pages.split(',').map(Number)) {
  const page = doc.loadPage(p - 1); const st = JSON.parse(page.toStructuredText().asJSON()); const L = [];
  for (const bl of st.blocks) for (const ln of (bl.lines || [])) L.push({ t: ln.text.trim(), x: ln.bbox.x, y: ln.bbox.y });
  let labs = [];
  for (const a of L) { if (!/^[A-ZÀ-Ú][a-zà-ú]+( [A-Za-zà-ú]+)?$/.test(a.t)) continue; const c = L.find(b => /^R\d{5}$/.test(b.t) && Math.abs(b.x - a.x) < 4 && b.y > a.y && b.y - a.y < 16); if (c) labs.push({ n: a.t, code: c.t, x: a.x, y: a.y }); }
  // also two-line names like "Cimento" "Queimado" handled loosely
  labs = labs.filter(a => labs.filter(b => Math.abs(b.y - a.y) < 3).length >= 2);
  const xs = [...new Set(labs.map(a => Math.round(a.x)))].sort((a, b) => a - b), ys = [...new Set(labs.map(a => Math.round(a.y)))].sort((a, b) => a - b);
  const dx = Math.min(...xs.slice(1).map((v, i) => v - xs[i]).filter(v => v > 30)), dy = Math.min(...ys.slice(1).map((v, i) => v - ys[i]).filter(v => v > 30));
  const w = dx - 22, h = (isFinite(dy) ? dy : dx * 0.66) - 18;
  const seen = new Set();
  for (const a of labs) { if (seen.has(a.code)) continue; seen.add(a.code);
    const top = a.y - (h - 20), bb = [a.x - 8, top, a.x - 8 + w, a.y - 3];
    const s = 4, pix = page.toPixmap(mupdf.Matrix.scale(s, s), mupdf.ColorSpace.DeviceRGB, false, true);
    const W = pix.getWidth(); // crop via drawing: use Pixmap subrect by re-rendering with translation
    const m = mupdf.Matrix.concat(mupdf.Matrix.translate(-bb[0], -bb[1]), mupdf.Matrix.scale(s, s));
    const pm = new mupdf.Pixmap(mupdf.ColorSpace.DeviceRGB, [0, 0, Math.round((bb[2] - bb[0]) * s), Math.round((bb[3] - bb[1]) * s)], false); pm.clear(255);
    const dev = new mupdf.DrawDevice(mupdf.Matrix.identity, pm); page.run(dev, m); dev.close();
    const f = `${p}-${a.code}.jpg`; fs.writeFileSync(path.join(out, f), pm.asJPEG(88)); res.push({ p, n: a.n, code: a.code, f });
  }
}
fs.writeFileSync(path.join(out, 'sw.json'), JSON.stringify(res)); console.log(res.length, res.map(r => r.p + ':' + r.n).join(', '));
