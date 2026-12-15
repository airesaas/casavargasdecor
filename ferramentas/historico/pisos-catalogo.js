// 15/12/2026: ambientes do catálogo com o nome da cor; rodapé com mais fotos.
const fs=require('fs'),f=require('path').join(__dirname,'..','..','index.html');let h=fs.readFileSync(f,'utf8');
const s=h.indexOf('{',h.indexOf('var MODS='));let d=0,j=s;for(;j<h.length;j++){const c=h[j];if(c=='{'||c=='[')d++;if(c=='}'||c==']')d--;if(!d)break}
const M=JSON.parse(h.slice(s,j+1));
const sai=['p01','p04','p05','p06','p07','p10','p11','p13'].map(x=>'img/ps/'+x+'.jpg');
let P=M.Pisos.filter(m=>!sai.includes(m[0])).map(m=>m[0]==='img/ps/p14.jpg'?[m[0],'Rodapé · Branco','Rodapé']:m);
const novos={Sofisticato:[['img/ps/a-sof.jpg','Sofisticato · Carambola']],Nobile:[['img/ps/a-nob.jpg','Nobile · Curupixá']],Bravo:[['img/ps/a-bra.jpg','Bravo · Embaúba'],['img/ps/a-bra2.jpg','Bravo · Neblina']],Terraza:[['img/ps/a-ter.jpg','Terraza · Teca']],Velluto:[['img/ps/a-vel.jpg','Velluto · Carvalho']],Splendore:[['img/ps/a-spl.jpg','Splendore · Cumaru']],'Rodapé':[['img/ps/a-rod1.jpg','Rodapé · Branco Liso'],['img/ps/a-rod2.jpg','Rodapé · Preto Liso'],['img/ps/a-rod3.jpg','Rodapé · Branco Liso']]};
for(const k in novos){const i=P.findIndex(m=>m[2]===k);P.splice(i<0?P.length:i,0,...novos[k].map(x=>[x[0],x[1],k]))}
M.Pisos=P;h=h.slice(0,s)+JSON.stringify(M)+h.slice(j+1);fs.writeFileSync(f,h);
const c={};P.forEach(m=>c[m[2]]=(c[m[2]]||0)+1);console.log(JSON.stringify(c));
