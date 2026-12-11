const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
const css=`
#cx{position:relative;height:100svh;min-height:620px;background:#0a0806;color:#f2ece2;overflow:hidden}
#cx canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#cx .veil{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 46%,transparent 52%,rgba(6,4,3,.7) 100%)}
#cx .cxcopy{position:absolute;left:clamp(18px,4vw,56px);top:clamp(80px,12vh,130px);max-width:min(420px,88vw);text-shadow:0 1px 18px rgba(8,5,3,.9);z-index:2}
#cx .k{font:500 11px/1.5 Jost,sans-serif;letter-spacing:.18em;text-transform:uppercase;opacity:.7}
#cx h1{font-family:'EB Garamond',serif;font-weight:400;font-size:clamp(46px,7vw,104px);line-height:.92;margin:12px 0 14px;letter-spacing:-.02em}
#cx h1 i{display:block;font-style:italic;opacity:.75}
#cx .ln{font:400 15px/1.6 Jost,sans-serif;opacity:.8;min-height:3.2em}
#cx .bar{position:absolute;left:clamp(12px,3vw,44px);right:clamp(12px,3vw,44px);bottom:clamp(12px,3vw,40px);display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;padding:12px 16px;border:1px solid rgba(242,236,226,.16);background:rgba(10,8,6,.7);border-radius:4px;z-index:2}
#cx .seg{display:inline-flex;border:1px solid rgba(242,236,226,.2);border-radius:3px;overflow:hidden}
#cx .seg button,#cxOpen{font:500 14px Jost,sans-serif;color:#f2ece2;background:transparent;border:0;padding:11px 16px;cursor:pointer;min-height:44px}
#cx .seg button+button{border-left:1px solid rgba(242,236,226,.2)}
#cx .seg button[aria-pressed=true]{background:#f2ece2;color:#120d09}
#cxOpen{background:#c9a35b;color:#120d09;border-radius:3px;font-weight:600}
#cx .lux{font:500 12px Jost,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.75;margin-left:auto}
#cx .lux b{font:400 28px 'EB Garamond',serif;letter-spacing:0;margin-left:8px;opacity:1}
#cx .poster{position:absolute;inset:0;background:url(img/Slider-1.jpg) center/cover;opacity:.55}
.gl-on #cx .poster{display:none}
@media (max-width:720px){#cx .lux{margin-left:0}#cx .bar{gap:10px}#cx .seg button{padding:10px 11px}}
`;
const html=`<section id="cx" aria-label="Cortina em 3D">
<div class="poster"></div><canvas id="gl" aria-label="Cortina em 3D na frente de uma janela"></canvas><div class="veil"></div>
<div class="cxcopy"><div class="k">Casa Vargas Decor · Goiânia</div><h1>Escolha o tecido.<i>Veja a luz.</i></h1><p class="ln" id="cxNote">Linho: filtra a luz e deixa a sala clara, sem ofuscar.</p></div>
<div class="bar"><div class="seg" role="group" aria-label="Tecido">
<button data-fab="linen" aria-pressed="true" data-note="Linho: filtra a luz e deixa a sala clara, sem ofuscar.">Linho</button>
<button data-fab="voil" aria-pressed="false" data-note="Voil: leve e translúcido, a luz passa quase toda.">Voil</button>
<button data-fab="black" aria-pressed="false" data-note="Blackout: bloqueia a luz. Com ele fechado, o quarto fica escuro.">Blackout</button></div>
<button id="cxOpen" aria-pressed="false">Abrir a cortina</button>
<div class="lux">Luz na sala<b id="cxLight">42%</b></div></div>
</section>
`;
h=h.replace('</style>',css+'</style>').replace('<main id="topo">','<main id="topo">\n'+html).replace('</body>','<script type="module" src="js/cortina.js"></script>\n</body>');
fs.writeFileSync('index.html',h);
