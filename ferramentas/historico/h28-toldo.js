// 15/12/2026 14:51: Herica: h28 parece rolô mas é toldo.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
h=h.replace('["img/hn/h28.jpg","Rolô tela solar · Varanda","Rolô"],','');
h=h.replace('"Toldo":[','"Toldo":[["img/hn/h28.jpg","Toldo vertical · Varanda","Toldo vertical"],');
fs.writeFileSync(f,h);
