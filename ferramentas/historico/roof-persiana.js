// 15/12/2026 14:45: Herica: Romana Roof não é toldo, é romana. Move de Toldo para Persiana.
const fs = require('fs'), f = require('path').join(__dirname, '..', '..', 'index.html');
let h = fs.readFileSync(f, 'utf8');
const s = h.indexOf('{', h.indexOf('var MODS='));
let d = 0, j = s;
for (; j < h.length; j++) { const c = h[j]; if (c == '{' || c == '[') d++; if (c == '}' || c == ']') d--; if (!d) break; }
const M = JSON.parse(h.slice(s, j + 1));
const roof = M.Toldo.filter(m => m[2] === 'Romana Roof');
M.Toldo = M.Toldo.filter(m => m[2] !== 'Romana Roof');
const i = M.Persiana.findIndex(m => m[2] === 'Romana');
const lastR = M.Persiana.map(m => m[2]).lastIndexOf('Romana');
M.Persiana.splice(lastR + 1, 0, ...roof);
h = h.slice(0, s) + JSON.stringify(M) + h.slice(j + 1);
fs.writeFileSync(f, h); console.log('movidas', roof.length, 'Toldo', M.Toldo.length, 'Persiana', M.Persiana.length);
