const fs=require('fs');let h=fs.readFileSync('index.html','utf8');
const cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw new Error(a);return [i,j+b.length]};
const MARK=`<svg class="mark" viewBox="0 0 124 92" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f28a16"/><stop offset="1" stop-color="#f2c200"/></linearGradient><clipPath id="sc"><polygon points="0,0 74,0 27,92 0,92"/></clipPath></defs><g class="sun" clip-path="url(#sc)"><circle cx="44" cy="40" r="31" fill="url(#sg)"/></g><polygon class="roof" points="27,86 75,4 90,4 42,86" fill="#5a5a5a"/><polyline class="roof2" points="90,4 120,36" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="square"/><g class="win" fill="#5a5a5a"><rect x="64" y="50" width="8" height="8"/><rect x="74" y="50" width="8" height="8"/><rect x="64" y="60" width="8" height="8"/><rect x="74" y="60" width="8" height="8"/></g></svg>`;
// abertura
let [a,b]=cut('<section id="topo">','</section>');
h=h.slice(0,a)+`<section id="topo">
 <div class="glow"></div>
 <div class="wrap hero">
  ${MARK}
  <h1 class="word" aria-label="Casa Vargas Decor"><span>CASA VARGAS</span><em>DECOR</em></h1>
  <p class="sub">Cortinas, persianas, toldos, papel de parede e tapetes em Goiânia.</p>
  <div class="cta2"><a class="btn" href="#orcamento">Pedir orçamento <i>→</i></a><a class="btn line" href="#cx">Testar tecidos</a></div>
  <a class="stars" href="#avaliacoes"><b>★★★★★</b> 4,8 no Google · 20 avaliações</a>
 </div>
</section>`+h.slice(b);
// trabalhos: só exemplos
[a,b]=cut('<section id="trabalhos">','</section>');
const ex=[['07','Cortina wave','Sala de jantar'],['37','Pé-direito alto','Sala'],['13','Cortina de linho','Escritório'],['21','Persiana rolô','Sala ampla']];
h=h.slice(0,a)+`<section id="trabalhos">
 <div class="wrap"><div class="kick">Trabalhos reais</div><h2>Casas de clientes,<br><em>do jeito que ficaram.</em></h2>
 <div class="ex">${ex.map(e=>`<figure><img src="img/p${e[0]}.jpg" alt="${e[1]}, ${e[2]}" loading="lazy"><figcaption>${e[1]}<span>${e[2]}</span></figcaption></figure>`).join('')}</div>
 <a class="btn line" href="https://www.instagram.com/casavargasdecor/" style="margin-top:34px">Ver mais no Instagram <i>→</i></a></div>
</section>`+h.slice(b);
// papel
h=h.replace('<div class="pp" id="pp"></div></div>','<div class="pp" id="pp"></div>\n  <a class="btn" href="https://api.whatsapp.com/send?phone=5562999830879&text='+encodeURIComponent('Olá, Casa Vargas Decor! Quero ver o catálogo de papel de parede.')+'" style="margin-top:34px">Ver o catálogo completo no WhatsApp <i>→</i></a></div>');
h=h.replace(/\['01','06','03','12','09','22','07','34','13','40','16','31','10','43','18','45','02','25','14','37','21','41','11','46'\]/,"['01','06','03','12','07','13','16','17']");
// remove reel js (reel não existe mais)
h=h.replace(/ var reel=\$\('reel'\);gal\.forEach[^\n]*\n/,'');
h=h.replace(/ var dn=false[^\n]*\n addEventListener\('pointerup'[^\n]*\n addEventListener\('pointermove'[^\n]*\n/,' var mv=0;\n');
h=h.replace("closest('.reel img,.pp img')","closest('.ex img,.pp img')");
// avaliações antes do orçamento
const rv=[['Viviane A.','Os prazos foram respeitados com precisão… A qualidade do trabalho superou minhas expectativas. Minha casa está linda, parece outra casa.'],['Manuella M. Q.','Desde o atendimento inicial até a instalação final, tudo foi feito com muito profissionalismo, cuidado e atenção aos detalhes.'],['Jaciara P.','Ótimo atendimento, trabalho excelente, o melhor com certeza. Super indico!'],['Priscila M.','Atendimento impecável e qualidade excelente. Só tenho a agradecer.']];
h=h.replace('<section id="orcamento">',`<section id="avaliacoes">
 <div class="wrap"><div class="kick">Avaliações no Google</div><h2><em>4,8</em> estrelas.<br>20 avaliações.</h2>
 <div class="rv">${rv.map(r=>`<blockquote><b>★★★★★</b><p>“${r[1]}”</p><cite>${r[0]} · Google</cite></blockquote>`).join('')}</div>
 <a class="btn line" href="https://www.google.com/maps/place/Casa+Vargas+Decor+-+Cortinas,+Persianas,+Toldos,+Tapetes/@-16.6883902,-49.2504401,17z/data=!4m8!3m7!1s0x935ef1ee08dca71f:0x99bf1baa698a1de9!8m2!3d-16.6883902!4d-49.2504401!9m1!1b1" target="_blank" rel="noopener" style="margin-top:34px">Ler todas no Google <i>→</i></a></div>
</section>

<section id="orcamento">`);
// logo no rodapé e header
h=h.replace('<footer>','<footer><div class="fmark">'+MARK.replace('class="mark"','class="mark sm"')+'<span>CASA VARGAS <em>DECOR</em></span></div>');
const css=`
#topo{height:100svh;min-height:640px;background:#0b0b0b;display:grid;place-items:center;text-align:center;padding:90px 0 40px}
#topo::after{display:none}
#topo .glow{position:absolute;left:50%;top:38%;width:min(900px,120vw);aspect-ratio:1;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(242,138,22,.28),rgba(242,138,22,0) 62%);animation:breathe 7s ease-in-out infinite alternate;pointer-events:none}
@keyframes breathe{to{transform:translate(-50%,-50%) scale(1.12);opacity:.75}}
.hero{position:relative;display:flex;flex-direction:column;align-items:center}
.mark{width:clamp(140px,18vw,240px);height:auto;overflow:visible}
.mark .sun{animation:rise 1.6s var(--e) both}.mark .roof{animation:slide 1.2s .25s var(--e) both}.mark .roof2{animation:fade 1s .55s var(--e) both}.mark .win{animation:fade 1s .75s var(--e) both}
@keyframes rise{from{transform:translateY(40px);opacity:0}}
@keyframes slide{from{transform:translate(-24px,30px);opacity:0}}
.word{margin-top:26px;font:400 clamp(40px,8vw,128px)/.95 'Audiowide',var(--h);letter-spacing:.02em;animation:fade 1.2s .6s var(--e) both}
.word em{display:block;font-style:normal;color:var(--o);font-size:.36em;letter-spacing:.35em;margin-top:10px}
.sub{margin-top:26px;color:#bdbdbd;font-size:clamp(17px,1.5vw,21px);max-width:44ch;animation:fade 1.2s .8s var(--e) both}
.cta2{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:30px;animation:fade 1.2s .95s var(--e) both}
.stars{margin-top:30px;color:#bdbdbd;font-size:15px;animation:fade 1.2s 1.1s var(--e) both}.stars b{color:var(--o);letter-spacing:2px;margin-right:6px}
.ex{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:50px}
.ex img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:18px;cursor:zoom-in;transition:transform 1s var(--e)}.ex figure:hover img{transform:scale(.97)}
.ex figcaption{margin-top:12px;font-weight:500}.ex figcaption span{display:block;color:var(--g);font-weight:400}
@media(max-width:820px){.ex{grid-template-columns:1fr 1fr}}
.pp{columns:auto!important;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.pp img{aspect-ratio:3/4;object-fit:cover;margin:0!important;border-radius:18px}
@media(max-width:820px){.pp{grid-template-columns:1fr 1fr}}
#avaliacoes{background:var(--k2)}
.rv{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:50px}
.rv blockquote{background:var(--k);border:1px solid #262626;border-radius:18px;padding:26px;display:flex;flex-direction:column;gap:16px;transition:transform .6s var(--e),border-color .4s}
.rv blockquote:hover{transform:translateY(-4px);border-color:var(--o)}
.rv b{color:var(--o);letter-spacing:2px}.rv p{font-size:17px;line-height:1.5;flex:1}.rv cite{font-style:normal;color:var(--g);font-size:14px}
@media(max-width:1000px){.rv{grid-template-columns:1fr 1fr}}@media(max-width:560px){.rv{grid-template-columns:1fr}}
.fmark{display:flex;align-items:center;gap:14px}.mark.sm{width:56px}.fmark span{font:400 16px 'Audiowide',var(--h);color:#fff}.fmark em{font-style:normal;color:var(--o)}
footer{align-items:center}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
h=h.replace('family=Bricolage+Grotesque','family=Audiowide&family=Bricolage+Grotesque');
h=h.replace('<a href="#contato">Contato</a>','<a href="#avaliacoes">Avaliações</a><a href="#contato">Contato</a>');
fs.writeFileSync('index.html',h);console.log('ok');
