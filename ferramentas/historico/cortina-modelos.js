// 15/12/2026 15:30: Higor: cada foto de cortina com o modelo certo (estava tudo Wave). Classificado olhando o cabeçote.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const PA=[16,41,43,44,47,48,49],PM=[45];
M.Cortina=M.Cortina.map((m,i)=>{const n=i+1;const mod=PA.includes(n)?'Prega Americana':PM.includes(n)?'Prega Macho':'Wave';return [m[0],mod+' · '+m[1],mod]});
const ord=['Wave','Prega Americana','Prega Macho','Movimento Novo'];
M.Cortina.sort((a,b)=>ord.indexOf(a[2])-ord.indexOf(b[2]));
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
const a="var ord=['Todos',";h=h.replace(a,a+"'Wave','Prega Americana','Prega Macho','Movimento Novo',");
fs.writeFileSync(f,h);const c={};M.Cortina.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c));
