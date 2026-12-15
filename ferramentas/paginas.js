// Gera uma página por produto (SEO local + destino dos anúncios).
// Uso: node ferramentas/paginas.js   (na raiz do repo). Lê MODS do index.html.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const MODS = (() => { const s = html.indexOf('{', html.indexOf('var MODS=')); let d = 0, i = s, q = null;
  for (; i < html.length; i++) { const c = html[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '{' || c === '[') d++; else if ((c === '}' || c === ']') && --d === 0) break; }
  return Function('return ' + html.slice(s, i + 1))(); })();
const WA = '5562996676218', SITE = 'https://casavargasdecor.com.br';

const P = [
  { slug: 'cortinas-goiania', k: 'Cortina', h1: 'Cortinas sob medida em Goiânia',
    title: 'Cortinas sob medida em Goiânia | Casa Vargas Decor',
    desc: 'Cortina wave, prega macho, linho, voil e blackout sob medida em Goiânia. Medição na sua casa, trilho suíço, instalação e até 10x sem juros.',
    intro: 'Cortinas de tecido feitas na medida da sua janela: wave, prega macho, prega americana e movimento novo, em linho, voil ou com blackout. A equipe vai até a sua casa, mede, ajuda a escolher o tecido e instala no trilho suíço.',
    pts: [['Wave', 'Dobras uniformes do teto ao chão, no trilho suíço. O modelo mais pedido para sala e quarto.'], ['Com ou sem blackout', 'Sem blackout deixa a luminosidade suave no ambiente. Com blackout, o quarto fica escuro de dia.'], ['Motorizada', 'Todos os modelos podem ser automatizados. Abre e fecha sem esforço.']],
    q: 'Quero um orçamento de cortina' },
  { slug: 'persianas-goiania', k: 'Persiana', h1: 'Persianas sob medida em Goiânia',
    title: 'Persianas em Goiânia: rolô, romana, horizontal | Casa Vargas Decor',
    desc: 'Persiana rolô tela solar e blackout, Dual Vision, romana, painel, horizontal de alumínio e madeira e Bee House em Goiânia. Medição, instalação e 10x sem juros.',
    intro: 'Persianas sob medida para sala, quarto, escritório e varanda: rolô em tela solar ou blackout, Dual Vision, romana, painel, horizontal de alumínio e de madeira, plissada e Bee House. Todas podem ser motorizadas.',
    pts: [['Rolô tela solar', 'Filtra o sol e mantém a vista para fora.'], ['Rolô blackout', 'Bloqueia a luminosidade. Ideal para quartos e salas de TV.'], ['Horizontal e romana', 'Alumínio, madeira ou tecido, para controlar a luz aos poucos.']],
    q: 'Quero um orçamento de persiana' },
  { slug: 'toldos-goiania', k: 'Toldo', h1: 'Toldos em Goiânia',
    title: 'Toldos em Goiânia: vertical, retrátil e fachada | Casa Vargas Decor',
    desc: 'Toldo vertical, retrátil e de fachada em tela solar para varandas, áreas gourmet, piscinas e lojas em Goiânia. Medição e instalação.',
    intro: 'Toldos em tela solar para varandas, áreas gourmet, piscinas, edículas e fachadas de lojas. Sob medida, com medição no local e instalação.',
    pts: [['Toldo vertical', 'Fecha a varanda contra sol e vento sem perder a vista.'], ['Toldo retrátil', 'Sombra na área da piscina quando você quiser.'], ['Fachada', 'Para comércio, com acabamento sob medida.']],
    q: 'Quero um orçamento de toldo' },
  { slug: 'papel-de-parede-goiania', k: 'Papel de parede', h1: 'Papel de parede em Goiânia',
    title: 'Papel de parede em Goiânia | Casa Vargas Decor',
    desc: 'Papel de parede floral, botânico, listras, texturas e infantil em Goiânia. Vários catálogos e instalação.',
    intro: 'Vários catálogos de papel de parede: floral, botânico, listras, texturas, geométrico e infantil. Escolha no showroom ou peça o catálogo pelo WhatsApp.',
    pts: [['Estilos', 'Floral, botânico, listras, texturas, geométrico e infantil.'], ['Catálogo', 'Peça pelo WhatsApp e escolha em casa.'], ['Instalação', 'A equipe mede a parede e instala.']],
    q: 'Quero ver o catálogo de papel de parede' },
  { slug: 'tapetes-goiania', k: 'Tapete', h1: 'Tapetes em Goiânia',
    title: 'Tapetes para sala e quarto em Goiânia | Casa Vargas Decor',
    desc: 'Tapetes para sala, quarto e escritório em Goiânia, em vários tamanhos e coleções. Veja os modelos e peça pelo WhatsApp.',
    intro: 'Tapetes para salas, quartos e escritórios, em várias coleções e tamanhos. Veja alguns modelos abaixo e peça os outros pelo WhatsApp.',
    pts: [['Coleções', 'Coloridos, neutros e de formas orgânicas.'], ['Tamanhos', 'Vários tamanhos para cada ambiente.'], ['Showroom', 'Veja de perto na Rua 86, Setor Sul.']],
    q: 'Quero ver os tapetes' },
  { slug: 'pisos-vinilicos-goiania', k: 'Pisos', h1: 'Piso vinílico em Goiânia',
    title: 'Piso vinílico, painel ripado e rodapé em Goiânia | Casa Vargas Decor',
    desc: 'Piso vinílico, painel ripado e rodapé em Goiânia, com instalação. Linhas Sofisticato, Nobile, Bravo, Studio e mais.',
    intro: 'Piso vinílico, painel ripado e rodapé com instalação. Várias cores e linhas, de madeira natural a concreto claro.',
    pts: [['Piso vinílico', 'Várias linhas e cores, de madeira natural a concreto claro.'], ['Painel ripado', 'Para parede de sala, varanda e área externa.'], ['Rodapé', 'Acabamento que combina com o piso.']],
    q: 'Quero um orçamento de piso' },
];

const FAQ = [['Vocês parcelam?', 'Sim, em até 10x sem juros.'], ['Preciso saber as medidas?', 'Não. Se não souber, a equipe confere as medidas na visita.'], ['Onde fica a loja?', 'Rua 86, Qd. F33, Lt. 30, nº 302, Setor Sul, Goiânia - GO.']];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function page(p) {
  const fotos = (MODS[p.k] || []).slice(0, 12);
  const wa = `https://api.whatsapp.com/send?phone=${WA}&text=${encodeURIComponent(p.q + ' (vi no site).')}`;
  const others = P.filter(o => o !== p).map(o => `<a href="/${o.slug}/">${o.h1.replace(/ em Goiânia| sob medida/g, '')}</a>`).join('');
  const ld = [{ '@context': 'https://schema.org', '@type': 'Service', name: p.h1, serviceType: p.k, areaServed: { '@type': 'City', name: 'Goiânia' }, provider: { '@type': 'HomeAndConstructionBusiness', name: 'Casa Vargas Decor', url: SITE + '/', telephone: '+55 62 99667-6218' }, url: `${SITE}/${p.slug}/` },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Casa Vargas Decor', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: p.h1, item: `${SITE}/${p.slug}/` }] }];
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${SITE}/${p.slug}/">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${SITE}/${fotos[0] ? fotos[0][0] : 'img/nv/n25.jpg'}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Casa Vargas Decor"><meta property="og:locale" content="pt_BR">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta name="theme-color" content="#0b0b0b">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Jost:wght@400..600&display=swap" rel="stylesheet">
<style>
:root{--k:#0b0b0b;--k2:#161616;--g:#a3a3a3;--w:#fff;--o:#f28a16;--h:'Bricolage Grotesque',sans-serif;--b:'Jost',sans-serif;--pad:clamp(18px,4vw,64px)}
*{box-sizing:border-box;margin:0;padding:0}body{background:var(--k);color:var(--w);font:400 17px/1.6 var(--b);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}img{display:block;max-width:100%}:focus-visible{outline:3px solid var(--o);outline-offset:3px}
.wrap{padding:0 var(--pad);max-width:1280px;margin:0 auto}
header{position:sticky;top:0;z-index:5;background:rgba(11,11,11,.85);backdrop-filter:blur(12px);border-bottom:1px solid #1f1f1f}
header .wrap{display:flex;justify-content:space-between;align-items:center;height:72px}header img{height:40px;width:auto}
.btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 24px;border-radius:999px;background:var(--o);color:var(--k);font-weight:600;transition:transform .3s}.btn:hover{transform:translateY(-2px)}
.btn.line{background:transparent;color:var(--w);border:1px solid #444}
.crumb{color:var(--g);font-size:14px;padding:28px 0 0}.crumb a{text-decoration:underline;text-underline-offset:3px}
h1,h2{font-family:var(--h);font-weight:800;letter-spacing:-.035em;line-height:1}
h1{font-size:clamp(40px,6.4vw,88px);margin:18px 0 22px;max-width:14ch}h1 em{font-style:normal;color:var(--o)}
.lead{font-size:clamp(18px,1.6vw,21px);color:#cfcfcf;max-width:60ch}
.cta{display:flex;gap:12px;flex-wrap:wrap;margin:30px 0 14px}.meta{color:var(--g);font-size:15px}.meta b{color:var(--o)}
.pts{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:64px 0}.pts div{background:var(--k2);border-radius:18px;padding:26px}
.pts h2{font-size:24px;letter-spacing:-.02em;margin-bottom:8px}.pts p{color:#bdbdbd}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.grid figure{position:relative;border-radius:16px;overflow:hidden;background:#1a1a1a}
.grid img{width:100%;aspect-ratio:3/4;object-fit:cover}.grid figcaption{position:absolute;left:0;right:0;bottom:0;padding:28px 14px 12px;font-size:14px;background:linear-gradient(transparent,rgba(0,0,0,.75))}
h2.s{font-size:clamp(32px,4vw,56px);margin:80px 0 26px}
details{border-top:1px solid #262626;padding:20px 0}details:last-child{border-bottom:1px solid #262626}summary{cursor:pointer;font-weight:600;font-size:19px;list-style:none;min-height:44px;display:flex;align-items:center}summary::after{content:"+";margin-left:auto;color:var(--o);font-size:24px}details[open] summary::after{content:"−"}details p{color:#bdbdbd;margin-top:8px}
.end{background:var(--o);color:var(--k);border-radius:28px;padding:clamp(32px,5vw,64px);margin:90px 0 40px;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}
.end h2{font-size:clamp(30px,4vw,54px);max-width:16ch}.end .btn{background:var(--k);color:var(--w)}
.more{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 30px}.more a{border:1px solid #333;border-radius:999px;padding:0 18px;min-height:44px;display:inline-flex;align-items:center;font-size:15px}.more a:hover{border-color:var(--o)}
footer{border-top:1px solid #1f1f1f;padding:30px 0;color:var(--g);font-size:15px}
@media(max-width:820px){.pts{grid-template-columns:1fr}.grid{grid-template-columns:1fr 1fr}}
</style>
</head>
<body>
<header><div class="wrap"><a href="/" aria-label="Casa Vargas Decor, página inicial"><img src="/img/CASA_VARGAS_SEM-FUNDO.png" alt="Casa Vargas Decor"></a><a class="btn" href="${wa}">WhatsApp</a></div></header>
<main class="wrap">
<nav class="crumb" aria-label="Caminho"><a href="/">Início</a> / ${esc(p.h1)}</nav>
<h1>${esc(p.h1).replace(/ (em Goiânia)$/, ' <em>$1</em>')}</h1>
<p class="lead">${esc(p.intro)}</p>
<div class="cta"><a class="btn" href="${wa}">Pedir orçamento no WhatsApp →</a><a class="btn line" href="tel:+5562996676218">(62) 99667-6218</a></div>
<p class="meta"><b>★ 4,8</b> no Google · Medição na sua casa · Até 10x sem juros</p>
<section class="pts">${p.pts.map(([t, d]) => `<div><h2>${esc(t)}</h2><p>${esc(d)}</p></div>`).join('')}</section>
<h2 class="s">Trabalhos e modelos</h2>
<div class="grid">${fotos.map(([src, nome]) => `<figure><img src="/${src}" alt="${esc(nome)}" loading="lazy" width="600" height="800"><figcaption>${esc(nome)}</figcaption></figure>`).join('')}</div>
<h2 class="s">Perguntas frequentes</h2>
${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
<section class="end"><h2>Faça seu orçamento sem compromisso.</h2><a class="btn" href="${wa}">Chamar no WhatsApp →</a></section>
<p class="meta" style="margin-bottom:14px">Veja também</p>
<nav class="more">${others}<a href="/">Site completo</a></nav>
</main>
<footer><div class="wrap">Casa Vargas Decor · Rua 86, Qd. F33, Lt. 30, nº 302 · Setor Sul · Goiânia - GO · (62) 99667-6218</div></footer>
</body>
</html>
`;
}

for (const p of P) {
  fs.mkdirSync(path.join(root, p.slug), { recursive: true });
  fs.writeFileSync(path.join(root, p.slug, 'index.html'), page(p));
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${SITE}/</loc><lastmod>${today}</lastmod></url>
${P.map(p => `<url><loc>${SITE}/${p.slug}/</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /ferramentas/\nDisallow: /docs/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('ok', P.map(p => p.slug + ':' + (MODS[p.k] || []).length).join(' '));
