const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
const cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i)+b.length;if(i<0)throw a;const t=h.slice(i,j);h=h.slice(0,i)+h.slice(j);return t};
let cx=cut('<section id="cx"','</section>\n');
cx=cx.replace('<h1>Escolha o tecido.<i>Veja a luz.</i></h1>','<h2>Escolha o tecido.<i>Veja a luz.</i></h2>').replace('Casa Vargas Decor · Goiânia','Nº 02 — Provador de tecidos');
let sim=cut('<section id="simulador"','</section>\n');
sim=sim.replace(' style="background:var(--surface)"','').replace('<img class="slogo" src="img/CASA_VARGAS_SEM-FUNDO.png" alt=""><h1>Toque na janela.<br><em>Veja a luz mudar.</em></h1>','<span class="no">Nº 04 — A sala</span><h2>Monte a sua sala.<br><em>Compare antes de comprar.</em></h2>');
const ph=[['07','Cortina wave','Sala de jantar'],['37','Pé-direito alto','Sala'],['08','Persiana rolô','Sala'],['43','Cortina wave','Escada'],['14','Cortina voil','Sala']];
const WA='https://api.whatsapp.com/send?phone=5562999830879';
const hero=`<section id="abre">
 <div class="ab-meta"><p><span>O que fazemos</span>Cortinas, persianas, toldos,<br>papel de parede e tapetes</p><p><span>Showroom</span>Rua 86 · Setor Sul<br>Goiânia - GO</p><p><span>WhatsApp</span><a href="${WA}">(62) 99983-0879</a></p></div>
 <h1 class="mega" aria-label="Casa Vargas Decor"><span>Casa</span><span>Vargas<em>Decor</em></span></h1>
 <div class="strip" aria-label="Trabalhos recentes">${ph.map((p,i)=>`<button type="button" class="st${i==0?' on':''}" aria-label="${p[1]}, ${p[2]}"><img src="img/p${p[0]}.jpg" alt="${p[1]} em ${p[2].toLowerCase()}"><span><b>0${i+1}</b>${p[1]}<i>${p[2]}</i></span></button>`).join('')}</div>
 <div class="ab-foot"><p>Medimos, fabricamos e instalamos. Você escolhe com calma, com a gente do lado.</p><a class="cta" href="#pedido">Pedir orçamento <b>→</b></a><a class="cta ghost" href="#cx">Testar os tecidos <b>↓</b></a></div>
</section>
`;
h=h.replace('<main id="topo">\n','<main id="topo">\n'+hero);
h=h.replace('<section id="produtos"',cx+'\n<section id="produtos"');
h=h.replace('<section id="como"',sim+'\n<section id="como"');
// numeração editorial
const nos={trabalhos:'Nº 01 — Trabalhos',produtos:'Nº 03 — Produtos',como:'Nº 05 — Como funciona',videos:'Nº 06 — Vídeos',pedido:'Nº 07 — Orçamento',duvidas:'Nº 08 — Dúvidas'};
for(const k in nos){const i=h.indexOf('<section id="'+k+'"');const j=h.indexOf('<span class="tag">',i);const e=h.indexOf('</span>',j);h=h.slice(0,j)+'<span class="tag no">'+nos[k]+h.slice(e);}
h=h.replace('<a href="#simulador">A sala</a>','<a href="#cx">Tecidos</a>\n   <a href="#simulador">A sala</a>');
h=h.replace('</style>',fs.readFileSync('_parts/v7.css','utf8')+'</style>');
h=h.replace('</script>\n<script type="module"',`;(function(){var s=document.querySelectorAll('#abre .st');s.forEach(function(b){function on(){s.forEach(function(x){x.classList.toggle('on',x===b)})}b.addEventListener('mouseenter',on);b.addEventListener('focus',on);b.addEventListener('click',on)})})();\n</script>\n<script type="module"`);
fs.writeFileSync('index.html',h);console.log('ok');
