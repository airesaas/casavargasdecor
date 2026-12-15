// 15/12/2026 Herica (áudio): Studio numa pasta só; rodapé sem foto repetida; toldos com nome completo.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
M.Pisos=M.Pisos.filter(m=>m[0]!=='img/ps/p14.jpg').map(m=>/ Studio$/.test(m[2])?[m[0],'Studio · '+m[1].split(' · ')[1],'Studio']:m);
const T={'Ipanema vertical':'Toldo Ipanema Vertical','Copacabana pivotante':'Toldo Copacabana Pivotante','Copacabana braço articulado':'Toldo Copacabana Braço Articulado'};
M.Toldo=M.Toldo.map(m=>{const t=T[m[2]]||m[2];return [m[0],m[1].replace(m[2],t),t]});
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
const rep=(a,b)=>{if(!h.includes(a))throw a;h=h.split(a).join(b)};
rep("'Sofisticato','Sofisticato Studio','Nobile','Nobile Studio','Bravo','Bravo Studio'","'Sofisticato','Nobile','Bravo','Studio'");
rep("t=['Todos','Ipanema vertical','Copacabana braço articulado','Copacabana pivotante'].filter(function(x){return tt.indexOf(x)>=0})","t=['Todos','Toldo Copacabana Braço Articulado','Toldo Copacabana Pivotante','Toldo Ipanema Vertical']");
rep('Piso Vinílico (Sofisticato, Nobile e Bravo, cada um também na versão Studio)','Piso Vinílico (Sofisticato, Nobile, Bravo e Studio)');
rep('Toldo Ipanema Vertical e Copacabana Pivotante,','Toldo Copacabana Braço Articulado, Toldo Copacabana Pivotante e Toldo Ipanema Vertical,');
fs.writeFileSync(f,h);const c={};M.Pisos.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c),M.Toldo.map(m=>m[1]).join(' | '));
