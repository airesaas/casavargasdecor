// 15/12/2026 14:20: fotos novas da Herica (painel, romana, Romana Roof) + correções dela.
const fs = require('fs'), f = require('path').join(__dirname, '..', '..', 'index.html');
let h = fs.readFileSync(f, 'utf8');
const s = h.indexOf('{', h.indexOf('var MODS='));
let d = 0, j = s;
for (; j < h.length; j++) { const c = h[j]; if (c == '{' || c == '[') d++; if (c == '}' || c == ']') d--; if (!d) break; }
const M = eval('(' + h.slice(s, j + 1) + ')');
const P = n => 'img/hn/h' + n + '.jpg';
// Persiana: painel antigo estava errado (Herica), sai; pe06 não é romana, sai.
M.Persiana = M.Persiana.filter(m => !['img/pe/pe08.jpg', 'img/pe/pe09.jpg', 'img/pe/pe10.jpg', 'img/pe/pe06.jpg'].includes(m[0]));
const novP = [
  [P(51), 'Painel · Escritório', 'Painel'], [P(52), 'Painel · Cozinha', 'Painel'], [P(53), 'Painel · Sala', 'Painel'],
  [P(60), 'Romana · Quarto de bebê', 'Romana'], [P(61), 'Romana · Quarto', 'Romana'], [P(63), 'Romana · Quarto infantil', 'Romana'],
  [P(64), 'Romana · Suíte', 'Romana'], [P(67), 'Romana · Parede', 'Romana'], [P(68), 'Romana · Suíte', 'Romana'], [P(69), 'Romana · Sala', 'Romana'],
];
M.Persiana = [...novP, ...M.Persiana];
// Toldo: Herica: a da piscina/fachada são Romana Roof; separar por modelo.
const tag = { 'img/nv/n40.jpg': 'Romana Roof', 'img/nv/n03.jpg': 'Braço articulado', 'img/nv/n12.jpg': 'Braço articulado', 'img/Slider-2.jpg': 'Braço articulado' };
M.Toldo = M.Toldo.map(m => [m[0], m[1], tag[m[0]] || (/externa/.test(m[1]) ? 'Persiana externa' : 'Toldo vertical')]);
const novT = [[54, 'Área gourmet'], [55, 'Área gourmet'], [58, 'Piscina'], [59, 'Piscina'], [57, 'Varanda'], [71, 'Área coberta'], [65, 'Área de lazer'], [70, 'Ambiente interno'], [66, 'Área externa'], [62, 'Piscina'], [56, 'Pergolado']]
  .map(([n, a]) => [P(n), 'Romana Roof · ' + a, 'Romana Roof']);
M.Toldo = [...novT, ...M.Toldo];
h = h.slice(0, s) + JSON.stringify(M) + h.slice(j + 1);
fs.writeFileSync(f, h); console.log('Persiana', M.Persiana.length, 'Toldo', M.Toldo.length);
