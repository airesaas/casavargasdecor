// 15/12/2026 15:23: Herica: tirar nomes de modelo das fotos de cortina; texto de trilho motorizado/automatizado.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
M.Cortina=M.Cortina.map(m=>{const p=m[1].split(' · ');return [m[0],p.length>1?p.slice(1).join(' · '):'Cortina',m[2]]});
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
const a='em tecido com forro ou blackout. Sob medida, do trilho ao acabamento, com instalação.';if(!h.includes(a))throw 'txt';
h=h.replace(a,a+' Todas podem ser instaladas em trilho motorizado e automatizado.');
fs.writeFileSync(f,h);console.log(M.Cortina.slice(0,4).map(m=>m[1]).join(' | '));
