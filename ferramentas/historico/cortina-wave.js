// 15/12/2026: Herica pediu tirar "Ambientes" dos filtros de cortina (só Wave, Movimento novo, Prega americana, Prega macho).
const fs = require('fs'), f = require('path').join(__dirname, '..', '..', 'index.html');
let h = fs.readFileSync(f, 'utf8');
const s = h.indexOf('"Cortina":[', h.indexOf('var MODS=')), e = h.indexOf(']],"Persiana"', s);
let seg = h.slice(s, e); const n = (seg.match(/"Ambientes"/g) || []).length;
h = h.slice(0, s) + seg.replace(/"Ambientes"/g, '"Wave"') + h.slice(e);
fs.writeFileSync(f, h); console.log('trocados', n);
