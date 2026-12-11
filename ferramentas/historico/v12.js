const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
function R(a,b){if(!h.includes(a))throw new Error('MISS '+a.slice(0,60));h=h.split(a).join(b)}
// 1 orçamento
R('<label>Seu nome<input','<label>Sabe as medidas?<div class="chips" id="med"><button type="button" aria-pressed="false" data-m="1">Sei a medida</button><button type="button" aria-pressed="true" data-m="0">Não sei</button></div></label>\n   <div class="medf" id="medf" hidden><label>Largura (m)<input id="mw" type="number" inputmode="decimal" min="0.3" step="0.05" placeholder="ex: 2,50"></label><label>Altura (m)<input id="mh" type="number" inputmode="decimal" min="0.3" step="0.05" placeholder="ex: 2,70"></label></div>\n   <label>Seu nome<input');
R("var m='Olá, Casa Vargas Decor!'+(n?' Aqui é '+n+'.':'')+' Quero um orçamento de '+sel.toLowerCase()+' para '+$('room').value.toLowerCase()+'.';",
 "var w=$('mw').value,hh=$('mh').value,med=know&&(w||hh)?' Medidas: '+(w||'?')+' m de largura x '+(hh||'?')+' m de altura.':' Ainda não sei as medidas.';var m='Olá, Casa Vargas Decor!'+(n?' Aqui é '+n+'.':'')+' Quero um orçamento de '+sel.toLowerCase()+' para '+$('room').value.toLowerCase()+'.'+med;");
R("$('room').onchange=upd;","var know=false;[].forEach.call($('med').children,function(b){b.onclick=function(){know=b.dataset.m==='1';[].forEach.call($('med').children,function(x){x.setAttribute('aria-pressed',x===b)});$('medf').hidden=!know;upd()}});$('mw').oninput=upd;$('mh').oninput=upd;$('room').onchange=upd;");
// 2 papéis: moldura que corta bordas brancas
R("var i=document.createElement('img');i.src='img/pp/m'+n+'.jpg';i.alt='Papel de parede do catálogo';i.loading='lazy';$('pp').appendChild(i)","var d=document.createElement('div');d.className='ppi';d.innerHTML='<img src=\"img/pp/m'+n+'.jpg\" alt=\"Papel de parede do catálogo\" loading=\"lazy\">';$('pp').appendChild(d)");
// 4 pop-up de produto + motion
const prods={Cortina:['Cortinas','Wave, linho com forro, voil e blackout. Sob medida, do trilho ao acabamento, com instalação.','img/p07.jpg'],Persiana:['Persianas','Rolô, romana, horizontal e Dual Vision, inclusive tela solar automatizada.','img/p21.jpg'],'Papel de parede':['Papel de parede','Vários catálogos: texturas, listras, infantis e padrões. Peça o catálogo pelo WhatsApp.','img/pp/m06.jpg'],Toldo:['Toldos','Sombra e proteção para varandas, áreas gourmet e fachadas.','img/Slider-2.jpg'],Tapete:['Tapetes','Conforto e personalidade para salas, quartos e escritórios.','img/Slider-4.jpg'],Almofadas:['Almofadas','O toque final que combina com cortina, tapete e sofá.','img/pp/m16.jpg']};
R('<div class="lb" id="lb"','<div class="pop" id="pop" role="dialog" aria-modal="true" aria-label="Produto"><div class="pbox"><button class="px" id="px" aria-label="Fechar">×</button><img id="pimg" alt=""><div class="ptx"><div class="kick">Produto</div><h3 id="pt"></h3><p id="pd"></p><div class="row"><a class="btn" id="pgo" href="#orcamento">Quero orçamento <i>→</i></a><a class="btn line" id="pwa" target="_blank" rel="noopener" href="#">Falar agora no WhatsApp</a></div></div></div></div>\n<div class="lb" id="lb"');
R("document.querySelectorAll('.p[data-k]').forEach(function(a){a.addEventListener('click',function(){pick(a.dataset.k)})});",
`var PR=${JSON.stringify(prods)},pop=$('pop');
 function openP(k){var p=PR[k];$('pt').textContent=p[0];$('pd').textContent=p[1];$('pimg').src=p[2];$('pimg').alt=p[0];$('pwa').href='https://api.whatsapp.com/send?phone=5562999830879&text='+encodeURIComponent('Olá, Casa Vargas Decor! Quero saber mais sobre '+p[0].toLowerCase()+'.');$('pgo').onclick=function(){pick(k);closeP()};pop.classList.add('on');document.body.style.overflow='hidden';$('px').focus()}
 function closeP(){pop.classList.remove('on');document.body.style.overflow=''}
 $('px').onclick=closeP;pop.addEventListener('click',function(e){if(e.target===pop)closeP()});addEventListener('keydown',function(e){if(e.key==='Escape')closeP()});
 document.querySelectorAll('.p[data-k]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();openP(a.dataset.k)})});
 var fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(fine){document.querySelectorAll('.p,.ex figure,.rv blockquote,.ppi').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateY(-4px)';c.style.setProperty('--mx',(x+.5)*100+'%');c.style.setProperty('--my',(y+.5)*100+'%')});c.addEventListener('pointerleave',function(){c.style.transform=''})});
  document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
  var cd=document.createElement('div');cd.className='cdot';document.body.appendChild(cd);var tx=0,ty=0,cx2=0,cy2=0;addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;cd.classList.toggle('big',!!e.target.closest('a,button,.p,.ppi,.ex img'))});(function loop(){cx2+=(tx-cx2)*.18;cy2+=(ty-cy2)*.18;cd.style.transform='translate('+cx2+'px,'+cy2+'px)';requestAnimationFrame(loop)})()}
 setTimeout(function(){var t=document.createElement('div');t.className='toast';t.innerHTML='<b>★ 4,8</b> no Google · Toque em um produto para ver detalhes<button aria-label="Fechar">×</button>';document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('on')});t.querySelector('button').onclick=function(){t.classList.remove('on')};setTimeout(function(){t.classList.remove('on')},7000)},2500);`);
const css=`
.medf{display:grid;grid-template-columns:1fr 1fr;gap:12px}.medf[hidden]{display:none}
.ppi{overflow:hidden;border-radius:18px;aspect-ratio:3/4;background:#eee;transition:transform .6s var(--e)}
.ppi img{width:100%!important;height:100%!important;aspect-ratio:auto!important;object-fit:cover;transform:scale(1.14);border-radius:0!important;transition:transform 1.2s var(--e)!important}
.ppi:hover img{transform:scale(1.22)}
.p,.ex figure,.rv blockquote{transition:transform .6s var(--e)!important;will-change:transform}
.p::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(400px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.16),transparent 45%);opacity:0;transition:opacity .4s}.p:hover::before{opacity:1}
.btn{transition:transform .35s var(--e),background .35s,color .35s!important}
.pop{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.7);backdrop-filter:blur(8px);display:grid;place-items:center;padding:18px;opacity:0;pointer-events:none;transition:opacity .45s var(--e)}
.pop.on{opacity:1;pointer-events:auto}
.pbox{position:relative;width:min(920px,100%);background:var(--k2);border-radius:24px;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;transform:translateY(30px) scale(.94);transition:transform .7s var(--e);max-height:92vh}
.pop.on .pbox{transform:none}
.pbox img{width:100%;height:100%;object-fit:cover;min-height:320px;clip-path:inset(0 0 100% 0);transition:clip-path 1s .15s var(--e)}.pop.on .pbox img{clip-path:inset(0)}
.ptx{padding:clamp(24px,4vw,48px);display:flex;flex-direction:column;justify-content:center;gap:14px}
.ptx h3{font-size:clamp(38px,4.5vw,64px)}.ptx p{color:#c7c7c7}.ptx .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}
.ptx>*{opacity:0;transform:translateY(14px);transition:opacity .6s,transform .7s var(--e)}.pop.on .ptx>*{opacity:1;transform:none}
.pop.on .ptx>*:nth-child(2){transition-delay:.2s}.pop.on .ptx>*:nth-child(3){transition-delay:.28s}.pop.on .ptx>*:nth-child(4){transition-delay:.36s}
.px{position:absolute;top:14px;right:14px;z-index:2;width:44px;height:44px;border-radius:50%;border:0;background:var(--k);color:#fff;font-size:24px;transition:transform .4s var(--e)}.px:hover{transform:rotate(90deg)}
@media(max-width:700px){.pbox{grid-template-columns:1fr}.pbox img{min-height:0;height:38vh}}
.cdot{position:fixed;left:0;top:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--o);pointer-events:none;z-index:99;mix-blend-mode:difference;transition:width .35s var(--e),height .35s var(--e),margin .35s var(--e)}
.cdot.big{width:46px;height:46px;margin:-23px 0 0 -23px}
.toast{position:fixed;left:50%;bottom:22px;z-index:70;transform:translate(-50%,140%);background:#fff;color:var(--k);border-radius:999px;padding:12px 12px 12px 22px;display:flex;align-items:center;gap:14px;font-size:15px;box-shadow:0 20px 50px -10px rgba(0,0,0,.5);transition:transform .8s var(--e);max-width:94vw}
.toast.on{transform:translate(-50%,0)}.toast b{color:var(--o)}.toast button{border:0;background:var(--k);color:#fff;width:32px;height:32px;border-radius:50%;flex:none}
.chips button:hover{border-color:var(--o)}
.kick::before{animation:grow 1.2s var(--e) both}@keyframes grow{from{width:0}}
.mark .sun circle{animation:pulse 4s 1.6s ease-in-out infinite alternate}@keyframes pulse{to{filter:drop-shadow(0 0 14px rgba(242,138,22,.8))}}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
fs.writeFileSync('index.html',h);
let s=fs.readFileSync('js/cortina.js','utf8');
const A='drape.position.x = -(1.62 - sx); drapeR.position.x = (1.62 - sx);';if(!s.includes(A))throw 'cx';
s=s.replace(A,'const off = 0.56 + 0.72*k; drape.position.x = -off; drapeR.position.x = off;');
fs.writeFileSync('js/cortina.js',s);console.log('ok');
