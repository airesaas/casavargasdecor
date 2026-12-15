// 15/12/2026 14:56: Herica: categorias de toldo = Vertical, Ipanema, Copacabana, Camboriú, Braço articulado.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');const n0=h.length;
const r=(a,b)=>{if(!h.includes(a))throw 'faltou: '+a.slice(0,60);h=h.replace(a,b)};
r('["img/nv/n03.jpg","Toldo Ipanema · Área externa","Ipanema"]','["img/nv/n03.jpg","Braço articulado · Área externa","Braço articulado"]');
r('["img/nv/n12.jpg","Toldo Ipanema · Varanda","Ipanema"]','["img/nv/n12.jpg","Braço articulado · Varanda","Braço articulado"]');
r("function chips(k,ms){var t=['Todos'];ms.forEach(function(m){var x=tg(m);if(t.indexOf(x)<0)t.push(x)});",
  "function chips(k,ms){var t=['Todos'];ms.forEach(function(m){var x=tg(m);if(t.indexOf(x)<0)t.push(x)});if(k==='Toldo')t=['Todos','Toldo vertical','Ipanema','Copacabana','Camboriú','Braço articulado'];");
r("if(ok&&!first)first=fg});",
  "if(ok&&!first)first=fg});var mz=$('pmods').querySelector('.mzf');if(!first){if(!mz){mz=document.createElement('p');mz.className='mz mzf';mz.textContent='Fotos deste modelo em breve. Peça pelo WhatsApp que a gente manda.';$('pmods').appendChild(mz)}mz.style.display=''}else if(mz)mz.style.display='none';");
fs.writeFileSync(f,h);console.log('ok',h.length-n0);
