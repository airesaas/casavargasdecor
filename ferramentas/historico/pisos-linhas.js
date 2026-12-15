// 15/12/2026 15:11: Herica: pisos como no catálogo, por linha (Sofisticato, Nobile, Bravo) e ripados por linha. Sem nome Ruffino.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const ord=['Sofisticato','Nobile','Bravo','Terraza','Velluto','Splendore','Rodapé'];
let L=M.Pisos.map(m=>{let l=m[1].split(' · ')[0];if(l==='Vinílico')l='Sofisticato';if(l==='Versatile')l='Rodapé';return [m[0],m[1].replace(/^Vinílico/,'Sofisticato'),l]}).filter(m=>ord.includes(m[2]));
// ambiente primeiro dentro de cada linha
L.sort((a,b)=>ord.indexOf(a[2])-ord.indexOf(b[2])||(/\/p\d/.test(b[0])-/\/p\d/.test(a[0])));
M.Pisos=L;h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
const a="var ord=['Todos',";if(!h.includes(a))throw 'ord';h=h.replace(a,a+"'Sofisticato','Nobile','Bravo','Terraza','Velluto','Splendore','Rodapé',");
fs.writeFileSync(f,h);const c={};L.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c));
