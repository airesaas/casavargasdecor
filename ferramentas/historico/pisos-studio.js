// 15/12/2026: Studio (pág. 8 do catálogo): Lunar, Chumbo, Grafite, Titânio, Areia, Neblina, Calacata, Marmogris, Crema, Concreto, Cimento Queimado, Griggio.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const st=[['a-bra2','Neblina'],['R38010','Lunar'],['R38011','Chumbo'],['R39010','Grafite'],['R39011','Titânio'],['R39012','Areia'],['R39013','Neblina'],['R34010','Calacata'],['R34011','Marmogris'],['R34020','Crema'],['R34021','Concreto'],['R34022','Cimento Queimado'],['R34023','Griggio']].map(([c,n])=>['img/ps/'+c+'.jpg','Studio · '+n,'Studio']);
const fora=st.map(m=>m[0]);let P=M.Pisos.filter(m=>!fora.includes(m[0]));
const i=P.findIndex(m=>m[2]==='Terraza');P.splice(i,0,...st);M.Pisos=P;
h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);
h=h.replace("['Piso Vinílico','Sofisticato','Nobile','Bravo']","['Piso Vinílico','Sofisticato','Nobile','Bravo','Studio']").replace("'Bravo','Painel Ripado','Terraza'","'Bravo','Studio','Painel Ripado','Terraza'").replace('Piso Vinílico (Sofisticato, Nobile e Bravo)','Piso Vinílico (Sofisticato, Nobile, Bravo e Studio)');
fs.writeFileSync(f,h);const c={};P.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c),h.includes("'Bravo','Studio'"));
