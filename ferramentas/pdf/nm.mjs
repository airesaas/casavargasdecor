import * as mupdf from "mupdf"; import fs from "fs";
const [pdf, pages] = process.argv.slice(2);
const doc = mupdf.Document.openDocument(fs.readFileSync(pdf), "application/pdf");
for (const p of pages.split(',').map(Number)) { const t = doc.loadPage(p-1).toStructuredText().asText().replace(/\s+/g,' ').slice(0,90); console.log(p, '|', t); }
