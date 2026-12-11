const fs=require('fs');let s=fs.readFileSync('js/cortina.js','utf8');
function R(a,b){if(!s.includes(a))throw new Error('MISSING '+a.slice(0,70));s=s.split(a).join(b)}
R("const state = { fab:'linen', wind:0.35,","let gustP = 0, lastX = null;\nconst state = { fab:'linen', wind:0.6,");
R("const wnd = state.layer === 'flat' ? 0 : state.wind, fl = state.layer === 'flat' ? 0.25 : state.full;","const wnd = state.wind + gustP, fl = state.full + 0.5*openK*openK*(3 - 2*openK); gustP *= Math.exp(-dt*1.2);");
R("const sx = 0.66*(1 - 0.72*k);","const sx = 0.66*(1 - 0.5*k);");
R("const ob = $('cxOpen');","host.addEventListener('pointermove', e => { if (lastX !== null) gustP = Math.min(1.8, gustP + Math.abs(e.clientX - lastX)*0.012); lastX = e.clientX; });\nhost.addEventListener('pointerleave', () => { lastX = null; });\nconst ob = $('cxOpen');");
fs.writeFileSync('js/cortina.js',s);
let h=fs.readFileSync('index.html','utf8');
const css=`
/* v8: índice de produtos com prévia no cursor */
#pgrid{display:block!important;border-bottom:1px solid var(--fg)}
#pgrid .pcard{display:grid!important;grid-template-columns:90px 1fr 1.1fr auto;align-items:center;gap:24px;padding:30px 0!important;border:0!important;border-top:1px solid var(--fg)!important;background:none!important;position:relative;cursor:default;counter-increment:pc;transition:padding .5s cubic-bezier(.22,1,.36,1)}
#pgrid{counter-reset:pc}
#pgrid .pcard::before{content:counter(pc,decimal-leading-zero);font:400 15px var(--sans);letter-spacing:.14em;color:var(--muted)}
#pgrid .pcard .tx{display:contents}
#pgrid .pcard h3{font:400 clamp(44px,6vw,96px)/.95 var(--serif)!important;letter-spacing:-.035em;margin:0;transition:transform .5s cubic-bezier(.22,1,.36,1),color .3s}
#pgrid .pcard p{margin:0;color:var(--muted);max-width:38ch}
#pgrid .pcard ul{display:none}
#pgrid .pcard .ph{position:fixed!important;left:0;top:0;width:300px;aspect-ratio:4/5;z-index:30;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(.85) rotate(-3deg);transition:opacity .3s,transform .5s cubic-bezier(.22,1,.36,1);box-shadow:0 30px 60px -20px rgba(0,0,0,.45)}
#pgrid .pcard:hover .ph{opacity:1;transform:translate(-50%,-50%) scale(1) rotate(2deg)}
#pgrid .pcard:hover h3{transform:translateX(18px);color:var(--accent)}
#pgrid .pcard:hover{padding-left:0!important}
@media (hover:none),(max-width:760px){#pgrid .pcard{grid-template-columns:1fr;gap:12px}#pgrid .pcard::before{display:none}#pgrid .pcard .ph{position:relative!important;width:100%;opacity:1;transform:none;box-shadow:none;aspect-ratio:16/10;order:-1}#pgrid .pcard:hover .ph{transform:none}}
/* v8: trabalhos como filme horizontal arrastável */
#rail{display:flex!important;gap:16px;overflow-x:auto;padding:0 clamp(16px,3vw,44px) 20px!important;max-width:none!important;cursor:grab;scrollbar-width:none;grid-auto-rows:auto}
#rail::-webkit-scrollbar{display:none}
#rail.drag{cursor:grabbing;scroll-snap-type:none}
#rail figure{flex:none!important;width:clamp(240px,26vw,380px)!important;grid-row:auto!important;grid-column:auto!important;margin:0}
#rail figure:nth-child(3n+1){width:clamp(300px,38vw,560px)!important}
#rail figure img{height:clamp(360px,62vh,640px)!important;aspect-ratio:auto!important;width:100%;object-fit:cover;user-select:none;-webkit-user-drag:none}
#rail figcaption{display:flex;justify-content:space-between;gap:10px;font:400 20px var(--serif)!important}
.dragHint{font:500 12px var(--sans);letter-spacing:.16em;text-transform:uppercase;color:var(--muted);padding:0 clamp(16px,3vw,44px) 14px}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
h=h.replace('<div class="rail" id="rail"','<p class="dragHint">← Arraste para ver mais →</p>\n <div class="rail" id="rail"');
const js=`;(function(){var pv=document.querySelectorAll('#pgrid .pcard');document.addEventListener('pointermove',function(e){pv.forEach(function(c){var p=c.querySelector('.ph');if(p&&matchMedia('(hover:hover)').matches){p.style.left=e.clientX+'px';p.style.top=e.clientY+'px'}})});
var r=document.getElementById('rail'),dn=false,sx=0,sl=0,mv=0;r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;dn=true;mv=0;sx=e.clientX;sl=r.scrollLeft;r.classList.add('drag')});addEventListener('pointerup',function(){dn=false;r.classList.remove('drag')});addEventListener('pointermove',function(e){if(!dn)return;mv+=Math.abs(e.movementX);r.scrollLeft=sl-(e.clientX-sx)});r.addEventListener('click',function(e){if(mv>6){e.stopPropagation();e.preventDefault()}},true)})();\n`;
h=h.replace("</script>\n<script type=\"module\"",js+"</script>\n<script type=\"module\"");
fs.writeFileSync('index.html',h);console.log('ok');
