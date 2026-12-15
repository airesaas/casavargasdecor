// 15/12/2026 15:35: lote de correções da Herica (cortinas, persiana perdida, rolô, pisos, toldos, tapete).
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
// Cortinas: reclassifica pela ordem atual (1-based); 29 é persiana (árvore de Natal)
const W=[4,6,18,19,21,22,24,25,26,28,30,32,33,34,35,37,38,41,42,43,44],PM=[40,53];
const persPerdida=M.Cortina[28];
M.Cortina=M.Cortina.map((m,i)=>{const n=i+1;const mod=W.includes(n)?'Wave':PM.includes(n)?'Prega Macho':'Prega Americana';const amb=m[1].split(' · ')[1];return [m[0],amb?mod+' · '+amb:mod,mod,n]}).filter(m=>m[3]!==29).map(m=>m.slice(0,3));
const ord=['Wave','Prega Americana','Prega Macho'];M.Cortina.sort((a,b)=>ord.indexOf(a[2])-ord.indexOf(b[2]));
// Persiana: árvore de Natal entra como Rolô; h51/h52 (novas de hoje) são rolô e vão na frente; tira rolôs feios
const feios=['img/pe/pe15.jpg','img/pe/pe16.jpg','img/pe/pe17.jpg','img/pe/pe18.jpg','img/nv/n20.jpg'];
let P=M.Persiana.filter(m=>!feios.includes(m[0]));
P=P.map(m=>m[0]==='img/hn/h51.jpg'?[m[0],'Rolô · Escritório','Rolô']:m[0]==='img/hn/h52.jpg'?[m[0],'Rolô · Cozinha','Rolô']:m);
const iR=P.findIndex(m=>m[2]==='Rolô');const novos=P.filter(m=>['img/hn/h51.jpg','img/hn/h52.jpg'].includes(m[0]));P=P.filter(m=>!novos.includes(m));
const iR2=P.findIndex(m=>m[2]==='Rolô');P.splice(iR2,0,...novos,[persPerdida[0],'Rolô · Sala','Rolô']);
M.Persiana=P;
// Pisos: Sofisticato, Nobile, Bravo = Piso; Terraza, Velluto, Splendore = Painel Ripado
M.Pisos=M.Pisos.map(m=>['Terraza','Velluto','Splendore'].includes(m[2])?[m[0],m[1],'Painel Ripado']:m);
fs.writeFileSync(f,h.slice(0,s)+JSON.stringify(M)+h.slice(j+1));
const c={};M.Cortina.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c),'Persiana',M.Persiana.length);
