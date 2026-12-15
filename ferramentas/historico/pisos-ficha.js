// 15/12/2026 Herica: especificação só com os dados da ficha do catálogo, sem texto a mais.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const SP={
'Sofisticato':'Colado · Régua 17,78 x 121,92 cm · Espessura 2 mm · Residencial moderado · Garantia 10 anos residencial',
'Nobile':'Colado · Régua 17,78 x 121,92 cm · Espessura 2 mm · Residencial geral · Garantia 10 anos residencial e 5 anos comercial',
'Bravo':'Colado · Régua 17,78 x 121,92 cm · Espessura 3 mm · Comercial pesado, industrial geral e residencial pesado · Garantia 10 anos residencial e 10 anos comercial',
'Studio':'Sofisticato: placa 45,72 x 45,72 cm · 2 mm · residencial moderado. Nobile: placa 91,44 x 91,44 cm · 2 mm · residencial geral. Bravo: placa 91,44 x 91,44 cm · 3 mm · comercial pesado, industrial geral e residencial pesado.',
'Terraza':'Área externa · Comprimento 290 cm · Largura 21,9 cm · Espessura 2,6 cm',
'Velluto':'Área interna · Comprimento 285 cm · Largura 25 cm · Espessura 1,1 cm',
'Splendore':'Área interna · Comprimento 285 cm · Largura 12,2 cm · Espessura 12 mm',
'Rodapé':'Rodapé 15 mm, Slim 10 mm e Light 13 mm · Barra 2,4 m · Garantia 3 anos'};
const i=h.indexOf('var SP=');const e=h.indexOf('};',i)+2;if(i<0)throw 1;
h=h.slice(0,i)+'var SP='+JSON.stringify(SP)+';'+h.slice(e);fs.writeFileSync(f,h);console.log('ok');
