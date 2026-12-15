// 15/12/2026 14:55: Herica: toldos não são "persiana externa" nem "braço articulado", são toldo vertical (modelos Ipanema, Copacabana...). Foto principal feia (Slider-2) trocada.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const bad='"Toldo":[["img/hn/h28.jpg","Toldo vertical · Varanda","Toldo vertical"],"Toldos"';
if(!h.includes(bad))throw 'PR nao achado';
h=h.replace(bad,'"Toldo":["Toldos"').replace('lojas.","img/Slider-2.jpg"]','lojas.","img/hn/h23.jpg"]');
const s=h.indexOf('"Toldo":[[',h.indexOf('var MODS=')),e=h.indexOf(']],"Tapete"',s)+2;
let L=JSON.parse(h.slice(s+8,e));
L=L.filter(m=>m[0]!=='img/Slider-2.jpg').map(m=>[m[0],m[1].replace('Persiana externa','Toldo vertical'),'Toldo vertical']);
L.splice(3,0,['img/hn/h28.jpg','Toldo vertical · Varanda','Toldo vertical']);
h=h.slice(0,s+8)+JSON.stringify(L)+h.slice(e);
fs.writeFileSync(f,h);console.log(L.length);
