const fs=require('fs');let t=fs.readFileSync('index.html','utf8');
function R(a,b){if(!t.includes(a)){console.log('MISSING',a.slice(0,70));return}t=t.split(a).join(b)}
// fontes
R('family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Figtree:wght@400;500;600;700','family=Instrument+Serif:ital@0;1&family=Bricolage+Grotesque:opsz,wght@12..96,400..800');
R('--display:"Fraunces",Georgia,serif; --body:"Figtree",system-ui,sans-serif;','--display:"Instrument Serif",Georgia,serif; --body:"Bricolage Grotesque",system-ui,sans-serif;');
R('.hero h1{font-size:clamp(2.8rem,6.2vw,5.4rem)','.hero h1{font-size:clamp(3.2rem,7.4vw,6.6rem)');
R('.head h2{font-size:clamp(2.2rem,4.6vw,3.8rem)','.head h2{font-size:clamp(2.6rem,5.4vw,4.6rem)');
R('.contact h2{font-size:clamp(2.6rem,6vw,5rem)','.contact h2{font-size:clamp(3rem,7vw,6rem)');
R('.strip div{font-family:var(--display);font-size:1.2rem','.strip div{font-family:var(--display);font-size:1.35rem');
// extras de design
R('</style>',`body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:90;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");mix-blend-mode:overlay}
em{font-style:italic}
.mq{overflow:hidden;white-space:nowrap;border-block:1px solid rgba(255,255,255,.14);background:#0b0a0d;padding:14px 0}
.mq div{display:inline-flex;gap:42px;animation:mq 38s linear infinite;font-family:var(--display);font-size:clamp(2rem,5vw,3.6rem);color:transparent;-webkit-text-stroke:1px rgba(244,236,224,.7);font-style:italic;padding-right:42px}
.mq i{color:var(--sun);-webkit-text-stroke:0;font-style:normal}
@keyframes mq{to{transform:translateX(-50%)}}
.pcard{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}.pcard:hover{transform:translateY(-6px) rotate(-.4deg);box-shadow:0 22px 50px rgba(0,0,0,.35)}
.tap.on{animation:none}
.photoBtn{margin-top:4px}
@media(prefers-reduced-motion:reduce){.mq div{animation:none}}
</style>`);
// strip: sem seguidores
R('<div><b>10x</b>sem juros</div><div><b>6</b>linhas de produtos</div><div><b>771</b>trabalhos no Instagram</div><div><b>5 mil</b>seguidores</div>','<div><b>10x</b>sem juros</div><div><b>6</b>linhas de produtos</div><div><b>Setor Sul</b>showroom em Goiânia</div><div><b>Zap</b>atendimento direto</div>');
const words=['Cortinas','Persianas','Toldos','Papel de parede','Tapetes','Almofadas'];
const seq=words.map(w=>w+' <i>✦</i>').join(' ');
R('<div class="dark"><div class="wrap strip">','<div class="mq" aria-hidden="true"><div><span>'+seq+'</span><span>'+seq+'</span></div></div>\n<div class="dark"><div class="wrap strip">');
// frase final
R('Vamos deixar a <em>luz</em> entrar?','Sua casa, <em>do seu jeito</em>. Comece agora.');
// sim html
R('<div><h3>Horário</h3><div class="opts two" id="simTime"></div></div>','<div><h3>Dia ou noite</h3><div class="opts two" id="simTime"></div></div>');
R('     <div><h3>Como está</h3><div class="opts three" id="simOpen"></div></div>\n','');
R('<div><h3>Papel de parede</h3><div class="thumbs" id="wallOpts"></div></div></div>','<div><h3>Papel de parede</h3><div class="thumbs" id="wallOpts"></div></div><a class="btn wa photoBtn" href="#" target="_blank" rel="noopener" data-ph="1">Ver fotos reais pelo WhatsApp</a></div>');
R('<div><h3>Modelo</h3><div class="thumbs" id="rugOpts"></div></div><div><h3>Tamanho</h3><div class="opts three" id="rugSize"></div></div></div>','<div><h3>Modelo</h3><div class="thumbs" id="rugOpts"></div></div></div>');
R('<div><h3>Modelo</h3><div class="thumbs" id="cushOpts"></div></div><div><h3>Tamanho</h3><div class="opts three" id="cushSize"></div></div><div><h3>Quantidade</h3><div class="opts four" id="cushQty"></div></div></div>','<div><h3>Modelo</h3><div class="thumbs" id="cushOpts"></div></div><a class="btn wa photoBtn" href="#" target="_blank" rel="noopener" data-ph="1">Ver fotos reais pelo WhatsApp</a></div>');
R('Esta é uma sala de exemplo. Troque a cortina, o papel de parede, o tapete e as almofadas e veja o resultado na hora.','Sala de exemplo: toque na cortina para abrir e fechar, e escolha dia ou noite para ver a luz mudar.');
R('Sala de exemplo, só para ilustrar. Cores e medidas reais são combinadas com a equipe.','Sala de exemplo, só para ilustrar. Modelos, cores e medidas reais são combinados com a equipe.');
// sim js
R("var S={prod:'voil',close:.55,","var S={prod:'voil',close:.12,");
R("var TIMES=[['Manhã',9],['Tarde',14],['Entardecer',18.5],['Noite',22]];","var TIMES=[['☀ Dia',14],['☾ Noite',22]];");
R("[].forEach.call($('simOpen').children,function(c,i){c.setAttribute('aria-pressed',Math.abs(OPENS[i][1]-S.close)<.03)})","");
R("b.textContent=S.close>.6?'Toque para abrir a cortina':'Toque para ver o efeito da cortina na sala';","b.textContent=S.close>.6?'Toque para abrir a cortina':'Toque para fechar a cortina';");
R(" group($('simOpen'),OPENS.map(function(o){return{html:o[0]}}),function(i){return Math.abs(OPENS[i][1]-S.close)<.03},function(i){animClose(OPENS[i][1])});\n","");
R(" group($('rugSize'),RSIZE.map(function(r){return{html:r[0]}}),function(i){return i===S.rugSize},function(i){S.rugSize=i});\n group($('cushSize'),CSIZE.map(function(c){return{html:c[2]}}),function(i){return i===S.cushSize},function(i){S.cushSize=i});\n group($('cushQty'),[1,2,3,4].map(function(n){return{html:String(n)}}),function(i){return i+1===S.qty},function(i){S.qty=i+1});\n"," var PH='https://api.whatsapp.com/send?phone=5562999830879&text='+encodeURIComponent('Olá! Aqui é o Higor. Podem me mandar fotos das almofadas e dos papéis de parede que vocês têm?');\n [].forEach.call(document.querySelectorAll('[data-ph]'),function(a){a.href=PH});\n");
R("var rs=RSIZE[S.rugSize][1],tw0=W*.5*rs,bw0=W*.78*rs,ty=H*.79,by=H*.985;","var rs=RSIZE[S.rugSize][1],tw0=W*.62*rs,bw0=W*.92*rs,ty=H*.74,by=H*.99;");
R(".tap{position:absolute;left:50%;bottom:14px;",".tap{position:absolute;left:50%;top:12px;");
R(".tap{font-size:.95rem;bottom:10px}",".tap{font-size:.95rem;top:10px}");
// mensagem da sala: so modelos
let i=t.indexOf("var msg='Olá, Casa Vargas Decor! Montei uma sala");let j=t.indexOf("\n",i);
t=t.slice(0,i)+"var msg='Olá, Casa Vargas Decor! Montei uma sala no site e gostei destes modelos: '+(S.prod==='none'?'':'janela com '+pn.toLowerCase()+'; ')+'papel de parede '+wn.toLowerCase()+'; tapete '+rn.toLowerCase()+'; almofadas '+cn.toLowerCase()+'. Podem me passar um orçamento?';"+t.slice(j);
// builder almofadas
R("  if(isC!==lastC){lastC=isC;$('w').value=isC?45:3;$('h').value=isC?45:2.6;$('w').step=isC?1:.05;$('h').step=isC?1:.05;$('w').max=isC?150:20;$('h').max=isC?150:10}\n  $('lw').textContent=isC?'Largura (cm)':'Largura (metros)';$('lh').textContent=isC?'Comprimento (cm)':'Altura (metros)';$('qtyF').hidden=!isC;","  $('w').parentNode.hidden=isC;$('h').parentNode.hidden=isC;$('qtyF').hidden=true;");
R("else if(k==='al'){big=qty+' <small>almofada'+(qty>1?'s':'')+' de '+Math.round(w)+' × '+Math.round(h)+' cm</small>';note='Conte para a gente o tecido e as cores que combinam com o seu ambiente.'}","else if(k==='al'){big='Fotos <small>pelo WhatsApp</small>';note='Toque em enviar e a equipe responde com fotos dos modelos de almofadas.'}");
R("var msg='Olá, Casa Vargas Decor! '+(who?'Sou '+who+'. ':'')+'Quero um orçamento de '","var msg=k==='al'?'Olá! Aqui é o Higor. Podem me mandar fotos das almofadas e dos papéis de parede que vocês têm?':'Olá, Casa Vargas Decor! '+(who?'Sou '+who+'. ':'')+'Quero um orçamento de '");
R("(k==='al'?', '+qty+' unidade(s) de '+Math.round(w)+' x '+Math.round(h)+' cm.':', com '+n1(w)+' m de largura por '+n1(h)+' m de altura.')","', com '+n1(w)+' m de largura por '+n1(h)+' m de altura.'");
fs.writeFileSync('index.html',t);
