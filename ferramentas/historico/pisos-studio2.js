// 15/12/2026: Studio dividido: Sofisticato Studio, Nobile Studio, Bravo Studio (preços diferentes).
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const L=c=>/R38/.test(c)?'Sofisticato Studio':/R39|a-bra2/.test(c)?'Bravo Studio':'Nobile Studio';
let P=M.Pisos.map(m=>m[2]==='Studio'?[m[0],m[1].replace('Studio',L(m[0])),L(m[0])]:m);
const o=['Sofisticato','Sofisticato Studio','Nobile','Nobile Studio','Bravo','Bravo Studio','Terraza','Velluto','Splendore','Rodapé'];
P.sort((a,b)=>o.indexOf(a[2])-o.indexOf(b[2]));M.Pisos=P;
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
h=h.replace("['Piso Vinílico','Sofisticato','Nobile','Bravo','Studio']","['Piso Vinílico','Sofisticato','Sofisticato Studio','Nobile','Nobile Studio','Bravo','Bravo Studio']")
 .replace("'Piso Vinílico','Sofisticato','Nobile','Bravo','Studio',","'Piso Vinílico','Sofisticato','Sofisticato Studio','Nobile','Nobile Studio','Bravo','Bravo Studio',")
 .replace('Piso Vinílico (Sofisticato, Nobile, Bravo e Studio)','Piso Vinílico (Sofisticato, Nobile e Bravo, cada um também na versão Studio)');
fs.writeFileSync(f,h);const c={};P.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c),h.includes("'Bravo Studio','Painel"));
