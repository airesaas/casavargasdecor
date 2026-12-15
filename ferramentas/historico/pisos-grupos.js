// 15/12/2026: Herica: Piso Vinílico (todas) > Sofisticato/Nobile/Bravo; Painel Ripado (todas) > Terraza/Velluto/Splendore. Ambientes sem linha.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const amb={'img/ps/p01.jpg':'Piso Vinílico · Sala','img/ps/p04.jpg':'Piso Vinílico · Quarto','img/ps/p05.jpg':'Piso Vinílico · Cozinha','img/ps/p06.jpg':'Piso Vinílico · Sala','img/ps/p07.jpg':'Piso Vinílico · Cozinha','img/ps/p10.jpg':'Painel Ripado · Varanda','img/ps/p11.jpg':'Painel Ripado · Sala','img/ps/p13.jpg':'Painel Ripado · Área externa','img/ps/p14.jpg':'Rodapé · Sala'};
M.Pisos=M.Pisos.map(m=>{if(amb[m[0]]){const c=amb[m[0]];return [m[0],c,c.split(' · ')[0]]}return [m[0],m[1],m[1].split(' · ')[0]]});
const o=['Piso Vinílico','Sofisticato','Nobile','Bravo','Painel Ripado','Terraza','Velluto','Splendore','Rodapé'];
M.Pisos.sort((a,b)=>o.indexOf(a[2])-o.indexOf(b[2]));
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
// grupos no filtro
const a="var ok=(f==='Todos'||fg.dataset.tag===f)";if(!h.includes(a))throw 'f';
h=h.replace(a,"var G={'Piso Vinílico':['Piso Vinílico','Sofisticato','Nobile','Bravo'],'Painel Ripado':['Painel Ripado','Terraza','Velluto','Splendore']};var ok=(f==='Todos'||fg.dataset.tag===f||(G[f]&&G[f].indexOf(fg.dataset.tag)>=0))");
h=h.replace("'Bravo','Painel Ripado','Terraza',","'Bravo','Terraza',").replace("'Sofisticato','Nobile','Bravo','Terraza'","'Piso Vinílico','Sofisticato','Nobile','Bravo','Painel Ripado','Terraza'");
fs.writeFileSync(f,h);const c={};M.Pisos.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c));
