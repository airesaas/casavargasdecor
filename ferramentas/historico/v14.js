const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!h.includes(a))throw new Error('MISS '+a.slice(0,50));h=h.split(a).join(b)};
const P=n=>'img/'+n+'.jpg', M=n=>'img/pp/m'+String(n).padStart(2,'0')+'.jpg';
const MODS={
 Cortina:[['p07','Wave'],['p13','Wave com luz natural'],['p33','Linho'],['p45','Voil'],['p43','Voil em arco'],['p37','Wave em sala'],['p42','Sala de TV'],['p52','Quarto'],['p32','Sala de jantar'],['p01','Pé-direito alto'],['p05','Cozinha'],['p20','Blackout'],['p14','Branca'],['p09','Cinza'],['Slider-3','Sala de estar']].map(([f,t])=>[P(f),t]),
 Persiana:[['p21','Rolô tela solar'],['p17','Rolô'],['p08','Rolô em sala'],['p35','Rolô blackout']].map(([f,t])=>[P(f),t]),
 'Papel de parede':Array.from({length:46},(_,i)=>i+1).map(n=>[M(n),'Modelo '+n]),
 Toldo:[[P('Slider-2'),'Toldo em varanda']],
 Tapete:[[P('Slider-4'),'Listrado'],[P('Slider-5'),'Sala']],
 Almofadas:[]
};
R('<div class="ptx">','<div class="ptx" id="ptx">');
R('</div></div></div>\n<div class="lb" id="lb"','</div></div><div class="mods" id="pmods"></div></div></div>\n<div class="lb" id="lb"');
R("function openP(k){var p=PR[k];","var MODS="+JSON.stringify(MODS)+";\n function openP(k){var p=PR[k];var ms=MODS[k]||[],g=$('pmods');g.innerHTML=ms.length?'<h4>Modelos <span>'+ms.length+'</span></h4><div class=\"mg\">'+ms.map(function(m,i){return '<figure style=\"--i:'+i+'\"><img src=\"'+m[0]+'\" alt=\"'+m[1]+'\" loading=\"lazy\"><figcaption>'+m[1]+'</figcaption></figure>'}).join('')+'</div>':'<h4>Modelos</h4><p class=\"mz\">Fotos em breve. Peça pelo WhatsApp que a gente manda os modelos.</p>';$('pop').querySelector('.pbox').scrollTop=0;");
R("var im=e.target.closest('.ex img,.pp img');","var im=e.target.closest('.ex img,.pp img,.mods img');");
const css=`
.pbox{overflow-y:auto;overscroll-behavior:contain}
.pbox>img{max-height:70vh}
.mods{grid-column:1/-1;padding:8px clamp(18px,3vw,40px) 36px}
.mods h4{font:700 22px/1 'Bricolage Grotesque',sans-serif;margin:10px 0 18px;display:flex;align-items:center;gap:10px}
.mods h4 span{background:var(--o);color:#000;font-size:13px;border-radius:999px;padding:4px 10px}
.mg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.mg figure{margin:0;border-radius:14px;overflow:hidden;background:#222;aspect-ratio:3/4;position:relative;cursor:zoom-in;opacity:0;transform:translateY(16px);transition:opacity .6s,transform .7s var(--e)}
.pop.on .mg figure{opacity:1;transform:none;transition-delay:calc(var(--i) * 40ms + .3s)}
.mg img{width:100%;height:100%;object-fit:cover;transition:transform .8s var(--e)}
.mg figure:hover img{transform:scale(1.08)}
.mg figcaption{position:absolute;left:0;right:0;bottom:0;padding:22px 10px 8px;font-size:12.5px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff}
.mz{color:#aaa}
.lb{z-index:90!important}
@media(max-width:700px){.mg{grid-template-columns:repeat(2,1fr)}}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
fs.writeFileSync('index.html',h);console.log('ok');
