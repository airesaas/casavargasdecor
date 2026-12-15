// 15/12/2026 15:06: Herica: tirar os "books soltos" (Papel > Mais modelos) e pôr toldo bonito no topo.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));const n=M['Papel de parede'].length;
M['Papel de parede']=M['Papel de parede'].filter(m=>!/^Modelo \d+/.test(m[1]));
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
h=h.replace('<img src="img/nv/n12.jpg" alt=""><span>Toldos</span>','<img src="img/hn/h22.jpg" alt=""><span>Toldos</span>');
fs.writeFileSync(f,h);console.log('papel',n,'->',M['Papel de parede'].length);
