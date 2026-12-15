// 15/12/2026: fotos novas da Herica (img/hn) no começo de MODS.
const fs = require('fs'), f = require('path').join(__dirname, '..', '..', 'index.html');
let h = fs.readFileSync(f, 'utf8');
const add = {
  Cortina: [['01', 'Wave · Sala de estar', 'Wave'], ['03', 'Wave · Sala de jantar', 'Wave'], ['19', 'Wave blackout · Sala de TV', 'Wave'], ['41', 'Wave · Pé-direito alto', 'Wave'], ['05', 'Wave com iluminação', 'Wave'], ['37', 'Wave · Sala de estar', 'Wave'],
    ['04', 'Wave · Escada', 'Ambientes'], ['08', 'Wave · Sala ampla', 'Ambientes'], ['02', 'Wave · Sala de reunião', 'Ambientes'], ['09', 'Wave · Escritório', 'Ambientes'], ['12', 'Wave · Sala de jantar', 'Ambientes'], ['15', 'Wave · Sala de estar', 'Ambientes'], ['17', 'Wave · Hall', 'Ambientes'], ['38', 'Wave · Área gourmet', 'Ambientes'], ['43', 'Wave · Parede de tijolinho', 'Ambientes'], ['42', 'Cortina voil · Porta de vidro', 'Ambientes'], ['11', 'Cortina de palco · Auditório', 'Ambientes']],
  Persiana: [['47', 'Dual Vision · Sala de estar', 'Dual Vision'], ['34', 'Dual Vision · Sala integrada', 'Dual Vision'], ['32', 'Dual Vision · Sala de jantar', 'Dual Vision'], ['18', 'Dual Vision · Sala ampla', 'Dual Vision'], ['33', 'Dual Vision · Sala de TV', 'Dual Vision'], ['16', 'Dual Vision preta · Sala de TV', 'Dual Vision'], ['45', 'Dual Vision · Living', 'Dual Vision'], ['06', 'Dual Vision · Divisória', 'Dual Vision'], ['31', 'Dual Vision preta · Detalhe', 'Dual Vision'], ['28', 'Rolô tela solar · Varanda', 'Rolô']],
  Toldo: [['23', 'Persiana externa · Fachada'], ['22', 'Persiana externa · Área gourmet']],
};
for (const [k, list] of Object.entries(add)) {
  const tag = `"${k}":[`, i = h.indexOf(tag, h.indexOf('var MODS='));
  if (i < 0) throw new Error('sem ' + k);
  const ins = list.map(([n, nome, fl]) => JSON.stringify(fl ? [`img/hn/h${n}.jpg`, nome, fl] : [`img/hn/h${n}.jpg`, nome])).join(',') + ',';
  if (h.includes(`img/hn/h${list[0][0]}.jpg`)) continue;
  h = h.slice(0, i + tag.length) + ins + h.slice(i + tag.length);
}
fs.writeFileSync(f, h);
console.log('ok');
