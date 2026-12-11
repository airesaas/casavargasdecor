const fs=require('fs');process.chdir(__dirname+'/..');let h=fs.readFileSync('index.html','utf8');
const R=(a,b)=>{if(!h.includes(a))throw new Error('MISS '+a.slice(0,60));h=h.split(a).join(b)};
// filter chips + data-tag + "Ver na parede" button
R(`<h4>Modelos <span>'+ms.length+'</span></h4><div class="mg">'+ms.map(function(m,i){return '<figure style="--i:'+i+'">`,
  `<h4>Modelos <span>'+ms.length+'</span></h4>'+chips(k,ms)+'<div class="mg">'+ms.map(function(m,i){return '<figure style="--i:'+i+'" data-tag="'+tagOf(m[1])+'">'+(simOk(m)?'<button class="sim" data-src="'+m[0]+'" data-name="'+m[1]+'">Ver na parede</button>':'')+'`);
R(`function openP(k){`, `function tagOf(l){l=l.toLowerCase();if(/mundo/.test(l))return 'Infantil';if(/texture|tramas/.test(l))return 'Texturas';if(/listra|xadrez/.test(l))return 'Listras e xadrez';if(/bot[aâ]nico|folhagem|palmeira|tropical/.test(l))return 'Botânico';if(/flor|rosa|ramo|passarinho|lil[aá]s|aquarela|toile|delicado|campo|azul/.test(l))return 'Floral';return 'Outros'}
function simOk(m){return /img\\/pp\\/|The Best|Texture|Tramas/.test(m[0]+m[1])}
function chips(k,ms){if(k!=='Papel de parede')return '';var t=['Todos','Floral','Botânico','Listras e xadrez','Texturas','Infantil','Outros'];return '<div class="chips">'+t.filter(function(x){return x==='Todos'||ms.some(function(m){return tagOf(m[1])===x})}).map(function(x,i){return '<button class="chip'+(i?'':' on')+'" data-f="'+x+'">'+x+'</button>'}).join('')+'</div>'}
document.addEventListener('click',function(e){var c=e.target.closest('.chip');if(c){var f=c.dataset.f;c.parentNode.querySelectorAll('.chip').forEach(function(b){b.classList.toggle('on',b===c)});document.querySelectorAll('#pmods figure').forEach(function(fg){fg.style.display=(f==='Todos'||fg.dataset.tag===f)?'':'none'});return}
var s=e.target.closest('.sim');if(s){e.stopPropagation();e.preventDefault();var w=document.getElementById('wall');w.querySelector('.wl').style.backgroundImage='url('+s.dataset.src+')';w.querySelector('.wn').textContent=s.dataset.name;w.querySelector('.wlike').dataset.src=s.dataset.src;w.querySelector('.wlike').dataset.name=s.dataset.name;w.classList.add('on')}},true);
function openP(k){`);
// simulator overlay markup
R('</body>', `<div id="wall" class="wall" onclick="if(event.target===this||event.target.closest('.wx'))this.classList.remove('on')"><div class="wbox"><button class="wx" aria-label="Fechar">✕</button><div class="room"><div class="wl"></div><div class="wsh"></div><div class="flo"></div>
<svg class="sofa" viewBox="0 0 400 150"><rect x="20" y="40" width="360" height="70" rx="18" fill="#cfc6b8"/><rect x="0" y="60" width="50" height="70" rx="16" fill="#bfb5a6"/><rect x="350" y="60" width="50" height="70" rx="16" fill="#bfb5a6"/><rect x="45" y="80" width="310" height="45" rx="10" fill="#d9d1c4"/><rect x="60" y="20" width="90" height="70" rx="14" fill="#e8e1d6"/><rect x="250" y="20" width="90" height="70" rx="14" fill="#e8e1d6"/><rect x="40" y="125" width="8" height="22" fill="#5a4a3a"/><rect x="352" y="125" width="8" height="22" fill="#5a4a3a"/></svg>
<svg class="lamp" viewBox="0 0 60 260"><path d="M10 0h40l8 50H2z" fill="#f3e3c4"/><rect x="28" y="50" width="4" height="200" fill="#333"/><rect x="12" y="248" width="36" height="8" rx="4" fill="#333"/></svg>
<svg class="plant" viewBox="0 0 90 200"><path d="M45 130C20 90 5 60 15 20c20 30 30 60 30 110zM45 130c25-40 40-70 30-110-20 30-30 60-30 110zM45 130c-5-50 0-90 0-125 5 35 10 75 0 125z" fill="#4e7a4a"/><path d="M22 125h46l-6 70H28z" fill="#b8805a"/></svg>
<div class="frame"></div></div><div class="wbar"><span class="wn"></span><button class="like wlike" data-cat="Papel de parede">♥ Gostei</button></div></div></div>
</body>`);
const css=`
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.chip{border:1px solid #444;background:transparent;color:#ddd;border-radius:999px;padding:8px 14px;font:600 13px/1 inherit;cursor:pointer;transition:background .25s,color .25s,border-color .25s}.chip:hover{border-color:var(--o)}.chip.on{background:var(--o);border-color:var(--o);color:#000}
.sim{position:absolute;left:8px;top:8px;z-index:3;border:0;border-radius:999px;padding:7px 10px;font:700 11.5px/1 inherit;background:rgba(0,0,0,.7);color:#fff;cursor:pointer}.sim:hover{background:var(--o);color:#000}
.wall{position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.88);display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .35s}.wall.on{opacity:1;pointer-events:auto}
.wbox{position:relative;width:min(960px,94vw);transform:scale(.96);transition:transform .45s var(--e)}.wall.on .wbox{transform:none}
.wx{position:absolute;right:-6px;top:-44px;background:#fff;color:#000;border:0;width:36px;height:36px;border-radius:50%;font-size:16px;cursor:pointer}
.room{position:relative;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#ddd}
.wl{position:absolute;inset:0 0 22% 0;background-size:260px auto;background-repeat:repeat}
.wsh{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 20%,rgba(255,240,210,.25),transparent 60%),linear-gradient(90deg,rgba(0,0,0,.25),transparent 25%,transparent 75%,rgba(0,0,0,.25));pointer-events:none}
.flo{position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(#a07a55,#7d5c3e);box-shadow:0 -6px 18px rgba(0,0,0,.35) inset}
.sofa{position:absolute;left:50%;bottom:9%;width:46%;transform:translateX(-50%);filter:drop-shadow(0 14px 14px rgba(0,0,0,.35))}
.lamp{position:absolute;left:12%;bottom:12%;height:52%;filter:drop-shadow(0 10px 10px rgba(0,0,0,.3))}
.plant{position:absolute;right:10%;bottom:12%;height:34%;filter:drop-shadow(0 10px 10px rgba(0,0,0,.3))}
.frame{position:absolute;left:50%;top:14%;width:16%;aspect-ratio:4/3;transform:translateX(-50%);background:linear-gradient(135deg,#e9dcc6,#c9b79a);border:6px solid #2b2b2b;box-shadow:0 8px 18px rgba(0,0,0,.35)}
.wbar{display:flex;justify-content:space-between;align-items:center;margin-top:12px;color:#fff;font-weight:600}.wbar .like{position:static}
@media(max-width:640px){.wl{background-size:150px auto}.sim{font-size:10.5px;padding:6px 8px}}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
fs.writeFileSync('index.html',h);console.log('ok');
