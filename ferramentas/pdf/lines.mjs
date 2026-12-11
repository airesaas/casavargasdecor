import * as mupdf from "mupdf"; import fs from "fs";
const [pdf, p] = process.argv.slice(2); const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf");
const page = doc.loadPage(p - 1); console.log(JSON.stringify(page.getBounds()));
const st = JSON.parse(page.toStructuredText().asJSON());
for (const bl of st.blocks) for (const ln of (bl.lines || [])) if (/^R\d{5}$/.test(ln.text.trim()) || /^[A-ZÀ-Ú][a-zà-ú]+( [A-Za-zà-ú]+)?$/.test(ln.text.trim())) console.log(ln.text.trim(), Math.round(ln.bbox.x), Math.round(ln.bbox.y), Math.round(ln.bbox.w));
