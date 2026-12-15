// 15/12/2026: nomes completos: "Piso Vinílico Sofisticato", "Painel Ripado Terraza" etc. (botões e legendas)
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const N={Sofisticato:'Piso Vinílico Sofisticato',Nobile:'Piso Vinílico Nobile',Bravo:'Piso Vinílico Bravo',Studio:'Piso Vinílico Studio',Terraza:'Painel Ripado Terraza',Velluto:'Painel Ripado Velluto',Splendore:'Painel Ripado Splendore'};
M.Pisos=M.Pisos.map(m=>{const t=N[m[2]];if(!t)return m;const cor=m[1].split(' · ').pop();const sub=m[2]==='Studio'?' '+m[1].replace('Piso Studio ','').split(' · ')[0]:'';return [m[0],t+sub+' · '+cor,t]});
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
const rep=(a,b)=>{if(!h.includes(a))throw a;h=h.split(a).join(b)};
rep("'Piso Vinílico':['Piso Vinílico','Sofisticato','Nobile','Bravo','Studio'],'Painel Ripado':['Painel Ripado','Terraza','Velluto','Splendore']","'Piso Vinílico':['Piso Vinílico Sofisticato','Piso Vinílico Nobile','Piso Vinílico Bravo','Piso Vinílico Studio'],'Painel Ripado':['Painel Ripado Terraza','Painel Ripado Velluto','Painel Ripado Splendore']");
rep("'Piso Vinílico','Sofisticato','Nobile','Bravo','Studio','Painel Ripado','Terraza','Velluto','Splendore',","'Piso Vinílico','Piso Vinílico Sofisticato','Piso Vinílico Nobile','Piso Vinílico Bravo','Piso Vinílico Studio','Painel Ripado','Painel Ripado Terraza','Painel Ripado Velluto','Painel Ripado Splendore',");
fs.writeFileSync(f,h);console.log([...new Set(M.Pisos.map(m=>m[2]))].join(' | '));console.log(M.Pisos.filter((m,i)=>i%9==0).map(m=>m[1]).join(' | '));
