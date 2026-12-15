// 15/12/2026 Herica: especificações como no catálogo (espessura, ambiente, medidas) ao escolher a linha.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const SP={
'Sofisticato':'Para residências e quartos de hotel. Régua 17,78 x 121,92 cm · espessura 2 mm · colado · uso residencial moderado · garantia 10 anos residencial.',
'Nobile':'Para residências, consultórios e escritórios. Régua 17,78 x 121,92 cm · espessura 2 mm · colado · uso residencial geral · garantia 10 anos residencial e 5 anos comercial.',
'Bravo':'Para áreas de grande movimentação. Régua 17,78 x 121,92 cm · espessura 3 mm · colado · uso comercial pesado, industrial geral e residencial pesado · garantia 10 anos residencial e 10 anos comercial.',
'Studio':'Placas com aparência de pedra, colado. Studio Sofisticato: placa 45,72 x 45,72 cm · 2 mm · residencial moderado. Studio Nobile: placa 91,44 x 91,44 cm · 2 mm · residencial geral. Studio Bravo: placa 91,44 x 91,44 cm · 3 mm · comercial pesado, industrial geral e residencial pesado.',
'Piso Vinílico':'Piso vinílico colado, em régua ou placa, de 2 mm ou 3 mm. Não propaga chamas, resiste a pragas, tem conforto termoacústico, é hipoalergênico e fácil de limpar.',
'Terraza':'Ripado para área externa. Comprimento 290 cm · largura 21,9 cm · espessura 2,6 cm · fixação reforçada com barrotes.',
'Velluto':'Ripado para área interna, em WPC. Comprimento 285 cm · largura 25 cm · espessura 1,1 cm · resistente à água e a pragas.',
'Splendore':'Ripado para área interna, fácil de instalar. Comprimento 285 cm · largura 12,2 cm · espessura 12 mm.',
'Painel Ripado':'Para paredes, tetos e móveis. Área externa: Terraza. Área interna: Velluto e Splendore.',
'Rodapé':'Rodapé de 15 mm, Rodapé Slim de 10 mm e Rodapé Light de 13 mm, em branco ou preto, liso ou frisado, de 3 a 20 cm de altura · barra de 2,4 m · garantia 3 anos.'};
const rep=(a,b)=>{if(!h.includes(a))throw a;h=h.replace(a,b)};
rep('id="pmods">','id="pmods"><p id="pspec" style="color:#bbb;font-size:15px;line-height:1.5;margin:4px 0 14px;max-width:70ch"></p>');
rep('var first=null,vi=0;','var first=null,vi=0;var SP='+JSON.stringify(SP)+';var ps=document.getElementById("pspec");if(ps)ps.textContent=SP[f]||"";');
rep("$('pimg').dataset.orig=p[2];","$('pimg').dataset.orig=p[2];if($('pspec'))$('pspec').textContent='';");
fs.writeFileSync(f,h);console.log('ok');
