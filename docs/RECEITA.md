# Site Casa Vargas Decor — receita para criações futuras

Site da loja da mãe do Higor (cortinas, persianas, toldos, papel de parede, tapetes, almofadas — Goiânia).
- No ar: https://casavargasdecor.com.br (GitHub Pages, repo `airesaas/casavargasdecor`, branch `main`; CNAME + .nojekyll).
- WhatsApp da loja: 5562999830879. Cores: laranja #f28a16, preto, cinza, branco. Perfil do Google verificado (conta do Higor) com o site.
- Aprovado pelo Higor em 11/12/2026 ("Fenomenal"; no iPhone 14 Pro Max "sensacional").

## O que funcionou (repetir em outros sites)
- **Um único index.html** estático, imagens em `img/` (≤800 px, JPEG), carga inicial ~0,7 MB. Imagens da galeria com `data-src` + IntersectionObserver (root = caixa da galeria).
- **Botão "♥ Gostei"** em cada modelo: abre WhatsApp com mensagem pronta citando categoria, nome e link da foto.
- **Orçamento** em chips (produto, ambiente, medidas) que monta a mensagem do WhatsApp. Almofadas: sem campo de medidas.
- **Filtro de estilos** (Floral, Botânico, Listras, Texturas, Infantil) e **simulador "Ver na parede"** (sala em CSS/SVG com o papel em repetição).
- Fotos de catálogos em PDF: renderizar com mupdf (npm), escolher as melhores, cortar faixas pretas e códigos do rodapé.
- Logo redesenhada em SVG (sol em degradê + casa). Sem `drop-shadow` dentro de clipPath (gera quadrado).
- Sem efeitos ligados à rolagem, exceto fade-in com IntersectionObserver (pedido do Higor). Sem backdrop-filter (pesa).

## Cortina interativa: 3D pré-gravado em vídeo (a grande lição)
- Three.js com tecido simulado ficava lindo mas travava em PC fraco (Intel HD 4000: 14–25 fps). Baixar qualidade = "feio". Solução: **gravar o 3D em vídeo** e tocar vídeo no site (60 fps em qualquer aparelho).
- 15 vídeos (5 modelos × 3 tecidos) em `vid/c/<modelo>-<tecido>.mp4`, 1920×840, 12 Mbps, 7 s: 0–3,5 s abre, 3,5–7 s fecha. Player `js/cortina-video.js`: dois <video> alternando (troca sem piscar), cada clique faz o movimento inteiro, “Luz na sala” calculada de `vid/c/meta.json`.
- **Gravar nos servidores do GitHub Actions, não no PC** (o PC do Higor desligava sob carga). Receita na branch `gravacao` do repo: `rec/server.js` (serve o site + injeta gravador), `rec/inject.js` (relógio virtual, 1/60 s por quadro, WebCodecs H.264 + mp4-muxer), `rec/run.js` (Puppeteer headless, `--no-sandbox --use-angle=swiftshader`), workflow `.github/workflows/gravar.yml` (matrix por modelo, ~35 min). Baixar com `gh run download`.
- Armadilhas: desligar o “congelar quando parado” e o redutor automático de resolução do 3D durante a gravação (geravam tela preta e pixelado). Servidor local de teste precisa responder `Range` (206) senão vídeo não faz seek.

## Teste
- Medir fps com rAF só com a aba visível (aba de fundo dá 1–2 fps falsos). Conferir vídeos amostrando quadros em canvas (brilho e saltos).
