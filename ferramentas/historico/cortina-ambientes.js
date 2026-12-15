// 15/12/2026 15:30: Herica: legenda da cortina = ambiente ou nada (sem "Cortina", "Porta de vidro"...); Auditório é Teatro. Sun Sheer nos filtros de persiana.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));const fora=['Cortina','Porta de vidro','Pé-direito alto','Pé-direito duplo','Parede de tijolinho'];
M.Cortina=M.Cortina.map(m=>{let [mod,amb]=m[1].split(' · ');if(amb==='Auditório')amb='Teatro';return [m[0],fora.includes(amb)?mod:mod+' · '+amb,m[2]]});
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
const a="if(k==='Toldo'){";if(!h.includes(a))throw 'toldo';
h=h.replace(a,"if(k==='Persiana'&&t.indexOf('Sun Sheer')<0)t.push('Sun Sheer');"+a);
const b="var ord=['Todos',";h=h.replace(b,b+"'Painel','Romana','Dual Vision','Rolô','Horizontal','Bee House','Sun Sheer',");
fs.writeFileSync(f,h);console.log('ok');
